/**
 * BRC Inventory - Web Native Bridge
 * Implements window.AndroidNative APIs for desktop & mobile browsers:
 * - In-app Toast notifications
 * - Real A4 Multi-page PDF generation (Invoice, Work Order, Vessels Checklist, Orders Report)
 * - Web Backup & Restore storage (localStorage snapshot store + JSON file picker)
 * - Browser Notification API & Reminder evaluation
 * - Geolocation, Google Maps, Dialer, Share & Print
 */
(function () {
  "use strict";

  // Don't overwrite if running inside Android WebView
  if (window.AndroidNative && typeof window.AndroidNative.shareDocumentPdf === "function") {
    return;
  }

  const BACKUP_STORE_KEY = "brc_web_backups_v1";
  const GOOGLE_ACCOUNTS_KEY = "brc_web_google_accounts_v1";
  let toastTimeout = null;
  let cachedLogoImg = null;

  function ensureToastElement() {
    let el = document.getElementById("brcWebToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "brcWebToast";
      el.className = "brc-web-toast";
      document.body.appendChild(el);
    }
    return el;
  }

  function showWebToast(msg) {
    if (!msg) return;
    const el = ensureToastElement();
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.classList.remove("show");
    }, 2800);
  }

  function loadLogoImage() {
    if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) {
      return Promise.resolve(cachedLogoImg);
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        cachedLogoImg = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = "brc_logo.svg";
    });
  }

  function base64ToBlob(base64, mimeType) {
    const binStr = atob(base64);
    const len = binStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binStr.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
  }

  function triggerDownloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // Build valid PDF 1.4 binary from an array of { dataBytes: Uint8Array, widthPx: number, heightPx: number }
  function buildPdfFromJpegPages(pages) {
    const pageW = 595;
    const pageH = 842;
    const encoder = new TextEncoder();
    const chunks = [];
    let offset = 0;
    const offsets = [0]; // object 0 is free

    function pushStr(str) {
      const bytes = encoder.encode(str);
      chunks.push(bytes);
      offset += bytes.length;
    }

    function pushBytes(bytes) {
      chunks.push(bytes);
      offset += bytes.length;
    }

    function startObj(id) {
      offsets[id] = offset;
      pushStr(`${id} 0 obj\n`);
    }

    function endObj() {
      pushStr("\nendobj\n");
    }

    pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

    const numPages = pages.length;
    // Object IDs:
    // 1: Catalog
    // 2: Pages
    // For each page i (0..numPages-1):
    //   pageObj = 3 + i*3
    //   contentObj = 4 + i*3
    //   imageObj = 5 + i*3
    startObj(1);
    pushStr("<< /Type /Catalog /Pages 2 0 R >>");
    endObj();

    const kidsRefs = pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ");
    startObj(2);
    pushStr(`<< /Type /Pages /Kids [${kidsRefs}] /Count ${numPages} >>`);
    endObj();

    pages.forEach((p, i) => {
      const pageObjId = 3 + i * 3;
      const contentObjId = 4 + i * 3;
      const imageObjId = 5 + i * 3;

      startObj(pageObjId);
      pushStr(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
        `/Resources << /XObject << /Im0 ${imageObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>`
      );
      endObj();

      const streamContent = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
      startObj(contentObjId);
      pushStr(`<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream`);
      endObj();

      startObj(imageObjId);
      pushStr(
        `<< /Type /XObject /Subtype /Image /Width ${p.widthPx} /Height ${p.heightPx} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.dataBytes.length} >>\nstream\n`
      );
      pushBytes(p.dataBytes);
      pushStr("\nendstream");
      endObj();
    });

    const xrefOffset = offset;
    const totalObjs = 2 + numPages * 3 + 1;
    pushStr(`xref\n0 ${totalObjs}\n`);
    pushStr("0000000000 65535 f \n");
    for (let id = 1; id < totalObjs; id++) {
      const offStr = String(offsets[id] || 0).padStart(10, "0");
      pushStr(`${offStr} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

    return new Blob(chunks, { type: "application/pdf" });
  }

  async function generatePdfBlob(jsonData) {
    const json = typeof jsonData === "string" ? JSON.parse(jsonData) : jsonData;
    const logoImg = await loadLogoImage();

    const docType = json.docType || "invoice";
    const orderNumber = json.orderNumber || "ORD-001";
    const customerName = json.customerName || "Customer";
    const customerPhone = json.customerPhone || "";
    const eventDate = json.eventDate || "";
    const eventTime = json.eventTime || "";
    const eventMeal = (json.eventMeal || "Lunch").trim() || "Lunch";
    const eventType = json.eventType || "Catering";
    const guestCount = Number(json.guestCount || 0);
    const venue = json.venue || "To be confirmed";
    const totalAmount = json.totalAmount || "₹0.00";
    const advancePaid = json.advancePaid || "₹0.00";
    const balanceDue = json.balanceDue || "₹0.00";
    const itemsArray = Array.isArray(json.items) ? json.items : [];
    const filterPeriod = json.filterPeriod || "All Orders";
    const filterSession = json.filterSession || "All Sessions";
    const filterStatus = json.filterStatus || "All Statuses";
    const reportDate = json.reportDate || "";
    const ordersCount = json.ordersCount !== undefined ? json.ordersCount : itemsArray.length;

    const pageWidth = 595;
    const pageHeight = 842;
    const scale = 3;
    const renderedPages = [];

    let pageNum = 1;
    let canvas, ctx;
    let y = 0;

    function startNewCanvasPage() {
      canvas = document.createElement("canvas");
      canvas.width = pageWidth * scale;
      canvas.height = pageHeight * scale;
      ctx = canvas.getContext("2d");
      ctx.scale(scale, scale);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, pageWidth, pageHeight);
    }

    function finishCurrentCanvasPage() {
      drawFooter(pageNum);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
      const base64 = dataUrl.split(",")[1];
      const binStr = atob(base64);
      const dataBytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) {
        dataBytes[i] = binStr.charCodeAt(i);
      }
      renderedPages.push({
        dataBytes,
        widthPx: canvas.width,
        heightPx: canvas.height
      });
    }

    function setFont(weight, size) {
      ctx.font = `${weight} ${size}px Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif`;
    }

    function drawRoundRect(x, ry, w, h, r, fillColor, strokeColor, lineWidth = 1) {
      ctx.beginPath();
      ctx.roundRect(x, ry, w, h, r);
      if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
      }
      if (strokeColor) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    }

    function drawCheckmark(cx, cy, size, strokeColor) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - size * 0.35, cy);
      ctx.lineTo(cx - size * 0.05, cy + size * 0.3);
      ctx.lineTo(cx + size * 0.4, cy - size * 0.32);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.restore();
    }

    function drawPillBadge(text, rightX, topY, height, bgColor, textColor, radius = height / 2, borderColor = null) {
      setFont("700", 10);
      const textW = ctx.measureText(text).width;
      const padH = 10;
      const pillW = textW + padH * 2;
      const leftX = rightX - pillW;
      drawRoundRect(leftX, topY, pillW, height, radius, bgColor, borderColor, 1);
      ctx.fillStyle = textColor;
      ctx.fillText(text, leftX + padH, topY + height / 2 + 3.4);
      return pillW;
    }

    function drawRightBrandHeader(topY) {
      let curY = topY;
      const rightEdge = pageWidth - 36;
      const logoW = 160;

      if (logoImg && logoImg.naturalWidth > 0) {
        const logoH = (logoW * logoImg.naturalHeight) / logoImg.naturalWidth;
        ctx.drawImage(logoImg, rightEdge - logoW, curY, logoW, logoH);
        curY += logoH + 11;
      } else {
        setFont("700", 10);
        ctx.fillStyle = "#DF0606";
        const bText = "BANGALORE REAL ESTATE CATERERS";
        ctx.fillText(bText, rightEdge - ctx.measureText(bText).width, curY + 12);
        setFont("700", 8.5);
        ctx.fillStyle = "#1B185A";
        const sText = "BRC CATERING & INVENTORY";
        ctx.fillText(sText, rightEdge - ctx.measureText(sText).width, curY + 24);
        curY += 33;
      }

      setFont("400", 8.5);
      ctx.fillStyle = "#475569";
      ["16th Cross Road,", "Kammanahalli, Oil mill road,", "Bengaluru, Karnataka 560084"].forEach((line, i) => {
        const w = ctx.measureText(line).width;
        ctx.fillText(line, rightEdge - w, curY + 10 + i * 11);
      });
      return curY + 36;
    }

    function drawHeader(headerTitle, subTitle) {
      setFont("700", 13.5);
      ctx.fillStyle = "#0F172A";
      ctx.fillText(headerTitle, 36, 32);

      setFont("400", 9.5);
      ctx.fillStyle = "#64748B";
      ctx.fillText(subTitle, 36, 46);

      setFont("700", 11);
      ctx.fillStyle = "#10B981";
      const ordText = (docType === "orders_summary" || docType === "orders_report") ? `${ordersCount} Orders` : `#${orderNumber}`;
      ctx.fillText(ordText, pageWidth - 36 - ctx.measureText(ordText).width, 36);

      ctx.beginPath();
      ctx.moveTo(36, 54);
      ctx.lineTo(pageWidth - 36, 54);
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 1;
      ctx.stroke();

      y = 68;
    }

    function drawFooter(currentPage) {
      ctx.beginPath();
      ctx.moveTo(36, pageHeight - 34);
      ctx.lineTo(pageWidth - 36, pageHeight - 34);
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 1;
      ctx.stroke();

      setFont("400", 9);
      ctx.fillStyle = "#94A3B8";
      ctx.fillText("Generated by BRC Inventory · Professional Catering Management", 36, pageHeight - 18);

      const pageStr = `Page ${currentPage}`;
      ctx.fillText(pageStr, pageWidth - 36 - ctx.measureText(pageStr).width, pageHeight - 18);
    }

    function newPageIfNeeded(requiredHeight, headerTitle, subTitle) {
      if (y + requiredHeight > pageHeight - 50) {
        finishCurrentCanvasPage();
        pageNum++;
        startNewCanvasPage();
        drawHeader(headerTitle, `${subTitle} (Cont.)`);
      }
    }

    const docDisplayTitle =
      docType === "work_order" ? "CATERING WORK ORDER" :
      docType === "vessels" ? "EQUIPMENT CHECKLIST" :
      docType === "custom_menu" ? "CATERING MENU" :
      docType === "vendor_payment_history" ? "VENDOR PAYMENT HISTORY" :
      (docType === "orders_summary" || docType === "orders_report") ? "ORDERS SUMMARY REPORT" :
      "INVOICE";

    startNewCanvasPage();
    y = 36;
    const rightBottomY = drawRightBrandHeader(y);

    if (docType === "custom_menu") {
      const menuName = json.menuName || "Custom Catering Menu";
      const foodType = json.foodType || "Veg";
      const totalDishes = json.totalDishes !== undefined ? json.totalDishes : itemsArray.length;

      setFont("700", 17);
      ctx.fillStyle = "#0F172A";
      const displayMenuName = menuName.length > 26 ? menuName.slice(0, 24) + "..." : menuName;
      ctx.fillText(displayMenuName, 36, y + 16);

      const ftLower = foodType.toLowerCase();
      const [ftBg, ftFg] =
        ftLower.includes("&") ? ["#FFFBEB", "#D97706"] :
        ftLower.includes("non") ? ["#FEF2F2", "#DC2626"] :
        ["#ECFDF5", "#059669"];
      drawRoundRect(36, y + 26, Math.max(66, ctx.measureText(foodType.toUpperCase()).width + 20), 20, 5, ftBg, null, 1);
      setFont("700", 9.5);
      ctx.fillStyle = ftFg;
      ctx.fillText(foodType.toUpperCase(), 46, y + 39.5);

      setFont("700", 11.5);
      ctx.fillStyle = "#0F172A";
      ctx.fillText(`Event Type: ${eventType}`, 36, y + 60);

      setFont("400", 9.5);
      ctx.fillStyle = "#64748B";
      ctx.fillText(`Total Selected Dishes: ${totalDishes} · Prepared via BRC Inventory`, 36, y + 74);
    } else if (docType === "vendor_payment_history") {
      const vName = json.vendorName || "Vendor";
      const vCategory = json.vendorCategory || "Supplier";
      const vPhone = json.vendorPhone || "";
      const vAddress = json.vendorAddress || "";
      const dateRange = json.dateFilterLabel || "All Dates";

      setFont("700", 17);
      ctx.fillStyle = "#0F172A";
      const dispVName = vName.length > 28 ? vName.slice(0, 26) + "..." : vName;
      ctx.fillText(dispVName, 36, y + 16);

      setFont("700", 10.5);
      ctx.fillStyle = "#10B981";
      ctx.fillText("VENDOR PAYMENT HISTORY", 36, y + 36);

      setFont("400", 9.5);
      ctx.fillStyle = "#64748B";
      const metaLine = [vCategory, vPhone, vAddress].filter(Boolean).join(" · ");
      ctx.fillText(metaLine.length > 62 ? metaLine.slice(0, 60) + "..." : (metaLine || "Supplier Account"), 36, y + 52);
      ctx.fillText(`Date Filter: ${dateRange} · Generated ${json.reportDate || ""}`, 36, y + 67);
    } else if (docType === "orders_summary" || docType === "orders_report") {
      setFont("700", 18);
      ctx.fillStyle = "#0F172A";
      const prefixText = "ORDERS REPORT ";
      ctx.fillText(prefixText, 36, y + 16);
      const prefixW = ctx.measureText(prefixText).width;
      ctx.fillStyle = "#10B981";
      ctx.fillText(`(${ordersCount} Orders)`, 36 + prefixW, y + 16);

      setFont("700", 12);
      ctx.fillStyle = "#0F172A";
      ctx.fillText("Catering Bookings & Financial Summary", 36, y + 40);

      setFont("400", 9.5);
      ctx.fillStyle = "#64748B";
      ctx.fillText(`Filters: ${filterPeriod} · ${filterSession} · ${filterStatus}`, 36, y + 56);
      const dateDisplay = reportDate ? `Report Date: ${reportDate}` : "Generated by BRC Catering Management";
      ctx.fillText(dateDisplay, 36, y + 71);
    } else {
      const docTitlePrefix =
        docType === "work_order" ? "WORK ORDER" :
        docType === "vessels" ? "VESSELS CHECKLIST" :
        "INVOICE";

      setFont("700", 18);
      ctx.fillStyle = "#0F172A";
      const prefixText = `${docTitlePrefix} `;
      ctx.fillText(prefixText, 36, y + 16);
      const prefixW = ctx.measureText(prefixText).width;
      ctx.fillStyle = "#10B981";
      ctx.fillText(`#${orderNumber}`, 36 + prefixW, y + 16);

      setFont("700", 12.5);
      ctx.fillStyle = "#0F172A";
      const forPrefix = docType === "invoice" ? "Invoice" : docType === "work_order" ? "Work Order" : "Checklist";
      ctx.fillText(`${forPrefix} for ${customerName}`, 36, y + 42);

      setFont("400", 9.5);
      ctx.fillStyle = "#64748B";
      ctx.fillText(`${eventDate} · ${eventTime} · ${eventType} · ${guestCount} Pax`, 36, y + 57);

      const customerAddr =
        (venue && venue !== "To be confirmed") ? `Address: ${venue}` :
        customerPhone ? `Phone: ${customerPhone}` :
        "Address: Grand Banquet Hall";
      ctx.fillText(customerAddr, 36, y + 71);
    }

    const leftBottomY = y + 76;
    y = Math.max(leftBottomY, rightBottomY) + 14;

    ctx.beginPath();
    ctx.moveTo(36, y);
    ctx.lineTo(pageWidth - 36, y);
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 1;
    ctx.stroke();
    y += 18;

    if (docType === "custom_menu") {
      const menuSections = Array.isArray(json.sections) ? json.sections : [];
      const menuName = json.menuName || "Custom Menu";
      let serial = 1;

      menuSections.forEach((sec) => {
        const dishes = Array.isArray(sec.dishes) ? sec.dishes : [];
        newPageIfNeeded(58, "CATERING MENU", menuName);

        drawRoundRect(36, y, pageWidth - 72, 26, 5, "#F1F5F9", "#E2E8F0", 1);
        setFont("700", 10.5);
        ctx.fillStyle = "#0F172A";
        ctx.fillText((sec.title || "Section").toUpperCase(), 46, y + 16.5);

        const secCountLabel = `${dishes.length} ${dishes.length === 1 ? "item" : "items"}`;
        setFont("700", 9.5);
        ctx.fillStyle = "#059669";
        ctx.fillText(secCountLabel, pageWidth - 46 - ctx.measureText(secCountLabel).width, y + 16.5);
        y += 28;

        if (dishes.length === 0) {
          setFont("400", 9.5);
          ctx.fillStyle = "#94A3B8";
          ctx.fillText("No dishes selected in this section", 46, y + 16);
          y += 26;
        } else {
          dishes.forEach((dishName, idx) => {
            newPageIfNeeded(24, "CATERING MENU", menuName);
            if (idx % 2 === 1) {
              ctx.fillStyle = "#FAFCFF";
              ctx.fillRect(36, y, pageWidth - 72, 22);
            }
            ctx.beginPath();
            ctx.moveTo(36, y + 22);
            ctx.lineTo(pageWidth - 36, y + 22);
            ctx.strokeStyle = "#F1F5F9";
            ctx.stroke();

            setFont("400", 9.5);
            ctx.fillStyle = "#94A3B8";
            ctx.fillText(`${serial++}`, 46, y + 15);

            setFont("700", 10.5);
            ctx.fillStyle = "#0F172A";
            ctx.fillText(String(dishName), 74, y + 15);

            setFont("400", 9.5);
            ctx.fillStyle = "#64748B";
            const sTitle = sec.title || "";
            ctx.fillText(sTitle, pageWidth - 46 - ctx.measureText(sTitle).width, y + 15);
            y += 22;
          });
        }
        y += 10;
      });
    } else if (docType === "work_order") {
      setFont("700", 16);
      ctx.fillStyle = "#0F172A";
      ctx.fillText("Catering Work Order", 36, y + 16);
      setFont("400", 10.5);
      ctx.fillStyle = "#64748B";
      ctx.fillText(`${customerName} · ${eventMeal} (${guestCount} Pax)`, 36, y + 33);
      drawPillBadge(`${itemsArray.length} Items`, pageWidth - 36, y + 10, 22, "#E6F9F2", "#10B981");

      ctx.beginPath();
      ctx.moveTo(36, y + 44);
      ctx.lineTo(pageWidth - 36, y + 44);
      ctx.strokeStyle = "#E2E8F0";
      ctx.stroke();
      y += 54;

      const grouped = {};
      itemsArray.forEach((item) => {
        const cat = (item.category || "Main Course").trim() || "Main Course";
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
      });

      Object.keys(grouped).forEach((catName) => {
        newPageIfNeeded(54, docDisplayTitle, "Work Order");
        setFont("700", 11);
        ctx.fillStyle = "#10B981";
        ctx.fillText(catName.toUpperCase(), 36, y + 14);
        y += 22;

        grouped[catName].forEach((item) => {
          newPageIfNeeded(42, docDisplayTitle, "Work Order");
          const itemName = item.name || "Dish";
          const itemQty = item.quantity || "1";
          const isPrep = !!item.prepared;
          const cardH = 34;

          drawRoundRect(36, y, pageWidth - 72, cardH, 10, "#F8FAFC", "#E2E8F0", 1);

          const circleX = 54;
          const circleY = y + cardH / 2;
          ctx.beginPath();
          ctx.arc(circleX, circleY, 8.5, 0, Math.PI * 2);
          if (isPrep) {
            ctx.fillStyle = "#10B981";
            ctx.fill();
            drawCheckmark(circleX, circleY, 12, "#FFFFFF");
          } else {
            ctx.fillStyle = "#FFFFFF";
            ctx.fill();
            ctx.strokeStyle = "#CBD5E1";
            ctx.lineWidth = 1.3;
            ctx.stroke();
            drawCheckmark(circleX, circleY, 11, "#94A3B8");
          }

          setFont("700", 12);
          ctx.fillStyle = isPrep ? "#64748B" : "#0F172A";
          ctx.fillText(itemName, 72, y + 21);

          drawPillBadge(itemQty, pageWidth - 48, y + 7, 20, "#FFFFFF", "#475569", 6, "#E2E8F0");
          y += cardH + 7;
        });
        y += 6;
      });
    } else if (docType === "vessels") {
      setFont("700", 16);
      ctx.fillStyle = "#0F172A";
      ctx.fillText("Catering Vessels Checklist", 36, y + 16);
      setFont("400", 10.5);
      ctx.fillStyle = "#64748B";
      ctx.fillText(`${customerName} · ${eventMeal} (${guestCount} Pax)`, 36, y + 33);
      drawPillBadge(`${itemsArray.length} Items`, pageWidth - 36, y + 10, 22, "#E6F9F2", "#10B981");

      ctx.beginPath();
      ctx.moveTo(36, y + 44);
      ctx.lineTo(pageWidth - 36, y + 44);
      ctx.strokeStyle = "#E2E8F0";
      ctx.stroke();
      y += 54;

      itemsArray.forEach((item) => {
        newPageIfNeeded(50, docDisplayTitle, "Vessels List");
        const itemName = item.name || "Equipment";
        const itemCat = item.category || "Equipment";
        const itemQty = item.quantity || "1 No";
        const isPacked = !!item.packed;
        const cardH = 42;

        drawRoundRect(36, y, pageWidth - 72, cardH, 10, "#F8FAFC", "#E2E8F0", 1);

        setFont("700", 12);
        ctx.fillStyle = "#0F172A";
        ctx.fillText(itemName, 50, y + 18);

        setFont("400", 9.5);
        ctx.fillStyle = "#64748B";
        ctx.fillText(`${itemCat} · Qty: ${itemQty}`, 50, y + 32);

        const circleX = pageWidth - 60;
        const circleY = y + cardH / 2;
        ctx.beginPath();
        ctx.arc(circleX, circleY, 8.5, 0, Math.PI * 2);
        if (isPacked) {
          ctx.fillStyle = "#10B981";
          ctx.fill();
          drawCheckmark(circleX, circleY, 12, "#FFFFFF");
        } else {
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.strokeStyle = "#CBD5E1";
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }
        y += cardH + 7;
      });
    } else if (docType === "orders_summary" || docType === "orders_report") {
      const totalW = pageWidth - 72;
      const boxGap = 8;
      const boxW = (totalW - boxGap * 3) / 4;
      const boxH = 46;
      const stats = [
        ["TOTAL ORDERS", `${ordersCount} Orders`, "#0F172A"],
        ["TOTAL VALUE", totalAmount, "#0F172A"],
        ["ADVANCE PAID", advancePaid, "#10B981"],
        ["BALANCE DUE", balanceDue, balanceDue && balanceDue !== "₹0.00" && balanceDue !== "₹0" ? "#EF4444" : "#10B981"]
      ];

      stats.forEach((stat, si) => {
        const bx = 36 + si * (boxW + boxGap);
        drawRoundRect(bx, y, boxW, boxH, 6, "#F8FAFC", "#E2E8F0", 1);
        setFont("700", 7.5);
        ctx.fillStyle = "#64748B";
        ctx.fillText(stat[0], bx + 8, y + 16);
        setFont("700", 11.5);
        ctx.fillStyle = stat[2];
        ctx.fillText(stat[1], bx + 8, y + 34);
      });
      y += boxH + 16;

      function drawOrdersTableHeader() {
        const thH = 24;
        drawRoundRect(36, y, pageWidth - 72, thH, 4, "#F1F5F9", "#E2E8F0", 1);
        setFont("700", 8.5);
        ctx.fillStyle = "#475569";
        ctx.fillText("#", 44, y + 15);
        ctx.fillText("ORDER / CLIENT", 68, y + 15);
        ctx.fillText("DATE & TIME", 218, y + 15);
        ctx.fillText("PAX / MEAL", 322, y + 15);
        ctx.fillText("STATUS", 412, y + 15);
        const amtW = ctx.measureText("TOTAL / DUE").width;
        ctx.fillText("TOTAL / DUE", pageWidth - 44 - amtW, y + 15);
        y += thH + 4;
      }

      drawOrdersTableHeader();

      itemsArray.forEach((ord, i) => {
        if (y + 36 > pageHeight - 50) {
          finishCurrentCanvasPage();
          pageNum++;
          startNewCanvasPage();
          drawHeader("ORDERS SUMMARY REPORT", `${filterPeriod} (Cont.)`);
          drawOrdersTableHeader();
        }
        const rowH = 32;
        if (i % 2 === 1) {
          ctx.fillStyle = "#FAFCFF";
          ctx.fillRect(36, y, pageWidth - 72, rowH);
        }
        ctx.beginPath();
        ctx.moveTo(36, y + rowH);
        ctx.lineTo(pageWidth - 36, y + rowH);
        ctx.strokeStyle = "#F1F5F9";
        ctx.stroke();

        setFont("400", 9);
        ctx.fillStyle = "#94A3B8";
        ctx.fillText(`${i + 1}`, 44, y + 19);

        setFont("700", 10);
        ctx.fillStyle = "#0F172A";
        ctx.fillText(`#${ord.orderNumber || "ORD"}`, 68, y + 13);

        setFont("400", 8.5);
        ctx.fillStyle = "#64748B";
        const cName = ord.customerName || "Customer";
        ctx.fillText(cName.length > 22 ? cName.slice(0, 20) + "..." : cName, 68, y + 25);

        setFont("700", 9.5);
        ctx.fillStyle = "#0F172A";
        ctx.fillText(ord.eventDate || "", 218, y + 13);

        setFont("400", 8.5);
        ctx.fillStyle = "#64748B";
        ctx.fillText(ord.eventTime || "", 218, y + 25);

        setFont("700", 9.5);
        ctx.fillStyle = "#0F172A";
        ctx.fillText(`${ord.guestCount || 0} Pax`, 322, y + 13);

        setFont("400", 8.5);
        ctx.fillStyle = "#64748B";
        ctx.fillText(ord.eventMeal || "", 322, y + 25);

        const st = ord.status || "Booked";
        const stLower = st.toLowerCase();
        const [stBg, stFg] =
          (stLower.includes("deliver") || stLower.includes("complet")) ? ["#ECFDF5", "#059669"] :
          stLower.includes("transit") ? ["#EFF6FF", "#2563EB"] :
          stLower.includes("pack") ? ["#FAF5FF", "#9333EA"] :
          (stLower.includes("cook") || stLower.includes("prepar")) ? ["#FFFBEB", "#D97706"] :
          stLower.includes("cancel") ? ["#FEF2F2", "#DC2626"] :
          ["#F1F5F9", "#475569"];
        drawPillBadge(st, 480, y + 7, 18, stBg, stFg, 4);

        const tot = ord.totalAmount || "₹0";
        const bal = ord.balanceDue || "₹0";
        setFont("700", 10);
        ctx.fillStyle = "#0F172A";
        ctx.fillText(tot, pageWidth - 44 - ctx.measureText(tot).width, y + 13);

        const hasDue = bal && bal !== "₹0.00" && bal !== "₹0";
        const dueText = hasDue ? `Due: ${bal}` : "Paid in Full";
        setFont("400", 8);
        ctx.fillStyle = hasDue ? "#EF4444" : "#10B981";
        ctx.fillText(dueText, pageWidth - 44 - ctx.measureText(dueText).width, y + 25);

        y += rowH;
      });
    } else if (docType === "vendor_payment_history") {
      const totalW = pageWidth - 72;
      const boxGap = 8;
      const boxW = (totalW - boxGap * 3) / 4;
      const boxH = 46;
      const totalPaidStr = json.totalPaid || "₹0";
      const totalBilledStr = json.totalBilled || "₹0";
      const curDueStr = json.balanceDue || "₹0";
      const hasOpenDue = curDueStr && curDueStr !== "₹0" && curDueStr !== "₹0.00";
      const vStats = [
        ["ENTRIES", `${itemsArray.length}`, "#0F172A"],
        ["TOTAL PAID", totalPaidStr, "#10B981"],
        ["TOTAL BILLED", totalBilledStr, "#D97706"],
        ["BALANCE DUE", curDueStr, hasOpenDue ? "#EF4444" : "#10B981"]
      ];

      vStats.forEach((stat, si) => {
        const bx = 36 + si * (boxW + boxGap);
        drawRoundRect(bx, y, boxW, boxH, 6, "#F8FAFC", "#E2E8F0", 1);
        setFont("700", 7.5);
        ctx.fillStyle = "#64748B";
        ctx.fillText(stat[0], bx + 8, y + 16);
        setFont("700", 11.5);
        ctx.fillStyle = stat[2];
        ctx.fillText(stat[1], bx + 8, y + 34);
      });
      y += boxH + 16;

      function drawVendorTxTableHeader() {
        const thH = 24;
        drawRoundRect(36, y, pageWidth - 72, thH, 4, "#F1F5F9", "#E2E8F0", 1);
        setFont("700", 8.5);
        ctx.fillStyle = "#475569";
        ctx.fillText("#", 44, y + 15);
        ctx.fillText("DATE & TIME", 68, y + 15);
        ctx.fillText("TRANSACTION", 174, y + 15);
        ctx.fillText("NOTES / DETAILS", 316, y + 15);
        const amtW = ctx.measureText("AMOUNT").width;
        ctx.fillText("AMOUNT", pageWidth - 44 - amtW, y + 15);
        y += thH + 4;
      }

      drawVendorTxTableHeader();

      if (itemsArray.length === 0) {
        setFont("400", 10);
        ctx.fillStyle = "#64748B";
        ctx.fillText("No payment or ledger transactions found for the selected date filter.", 44, y + 22);
        y += 34;
      } else {
        itemsArray.forEach((tx, i) => {
          if (y + 36 > pageHeight - 50) {
            finishCurrentCanvasPage();
            pageNum++;
            startNewCanvasPage();
            drawHeader("VENDOR PAYMENT HISTORY", `${json.vendorName || "Vendor"} (Cont.)`);
            drawVendorTxTableHeader();
          }
          const rowH = 30;
          if (i % 2 === 1) {
            ctx.fillStyle = "#FAFCFF";
            ctx.fillRect(36, y, pageWidth - 72, rowH);
          }
          ctx.beginPath();
          ctx.moveTo(36, y + rowH);
          ctx.lineTo(pageWidth - 36, y + rowH);
          ctx.strokeStyle = "#F1F5F9";
          ctx.stroke();

          setFont("400", 9);
          ctx.fillStyle = "#94A3B8";
          ctx.fillText(`${i + 1}`, 44, y + 19);

          setFont("600", 9);
          ctx.fillStyle = "#0F172A";
          const dtStr = String(tx.dateLabel || tx.time || "");
          ctx.fillText(dtStr.length > 18 ? dtStr.slice(0, 16) + ".." : dtStr, 68, y + 19);

          setFont("700", 9.5);
          ctx.fillStyle = "#0F172A";
          const titleStr = String(tx.title || "Entry");
          ctx.fillText(titleStr.length > 24 ? titleStr.slice(0, 22) + "..." : titleStr, 174, y + 19);

          setFont("400", 8.5);
          ctx.fillStyle = "#64748B";
          const descStr = String(tx.description || "—");
          ctx.fillText(descStr.length > 28 ? descStr.slice(0, 26) + "..." : descStr, 316, y + 19);

          const amtText = String(tx.amountLabel || "—");
          const kind = String(tx.kind || "").toLowerCase();
          setFont("700", 9.5);
          ctx.fillStyle =
            kind === "paid" ? "#059669" :
            kind === "billed" ? "#D97706" :
            "#475569";
          ctx.fillText(amtText, pageWidth - 44 - ctx.measureText(amtText).width, y + 19);

          y += rowH;
        });
      }
    } else {
      // INVOICE
      drawRoundRect(36, y, pageWidth - 72, 26, 6, "#F8FAFC", "#E2E8F0", 1);
      setFont("700", 9.5);
      ctx.fillStyle = "#475569";
      ctx.fillText("#", 46, y + 17);
      ctx.fillText("ITEM DETAILS", 74, y + 17);
      ctx.fillText("TYPE", 330, y + 17);
      const qHeadW = ctx.measureText("QUANTITY").width;
      ctx.fillText("QUANTITY", pageWidth - 46 - qHeadW, y + 17);
      y += 28;

      itemsArray.forEach((item, i) => {
        newPageIfNeeded(26, docDisplayTitle, "Invoice");
        if (i % 2 === 1) {
          ctx.fillStyle = "#FAFCFF";
          ctx.fillRect(36, y, pageWidth - 72, 24);
        }
        ctx.beginPath();
        ctx.moveTo(36, y + 24);
        ctx.lineTo(pageWidth - 36, y + 24);
        ctx.strokeStyle = "#F1F5F9";
        ctx.stroke();

        setFont("400", 9.5);
        ctx.fillStyle = "#94A3B8";
        ctx.fillText(`${i + 1}`, 46, y + 16);

        setFont("700", 11);
        ctx.fillStyle = "#0F172A";
        ctx.fillText(item.name || "Dish", 74, y + 16);

        setFont("400", 10);
        ctx.fillStyle = "#64748B";
        ctx.fillText(item.category || "Dish", 330, y + 16);

        const itemQty = item.quantity || "1";
        setFont("700", 11);
        ctx.fillStyle = "#0F172A";
        ctx.fillText(itemQty, pageWidth - 46 - ctx.measureText(itemQty).width, y + 16);
        y += 24;
      });

      newPageIfNeeded(105, docDisplayTitle, "Invoice");
      y += 14;
      ctx.beginPath();
      ctx.moveTo(36, y);
      ctx.lineTo(pageWidth - 36, y);
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      y += 18;

      setFont("700", 14);
      ctx.fillStyle = "#0F172A";
      ctx.fillText("Total Invoice Amount", 36, y + 10);
      setFont("700", 16);
      ctx.fillText(totalAmount, pageWidth - 36 - ctx.measureText(totalAmount).width, y + 10);
      y += 26;

      setFont("400", 12);
      ctx.fillStyle = "#64748B";
      ctx.fillText("Advance Paid", 36, y + 8);
      setFont("700", 13.5);
      ctx.fillStyle = "#10B981";
      ctx.fillText(advancePaid, pageWidth - 36 - ctx.measureText(advancePaid).width, y + 8);
      y += 22;

      setFont("400", 12);
      ctx.fillStyle = "#64748B";
      ctx.fillText("Outstanding", 36, y + 8);
      setFont("700", 13.5);
      ctx.fillStyle = "#EF4444";
      ctx.fillText(balanceDue, pageWidth - 36 - ctx.measureText(balanceDue).width, y + 8);
      y += 30;
    }

    finishCurrentCanvasPage();
    return buildPdfFromJpegPages(renderedPages);
  }

  function formatBackupDate(date) {
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  }

  function readBackupStore() {
    try {
      const raw = localStorage.getItem(BACKUP_STORE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function writeBackupStore(arr) {
    try {
      localStorage.setItem(BACKUP_STORE_KEY, JSON.stringify(arr.slice(0, 15)));
    } catch (_) {}
  }

  function sendBrowserNotification(title, body) {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return false;
    }
    try {
      new Notification(title, {
        body,
        icon: "brc_logo.svg"
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  window.AndroidNative = {
    isWebEnvironment: true,

    showToast(message) {
      showWebToast(message);
    },

    hapticFeedback() {
      if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
        try {
          navigator.vibrate(15);
        } catch (_) {}
      }
    },

    isSystemNightMode() {
      return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    },

    setStatusBarColor(colorHex, lightIcons) {
      let meta = document.querySelector('meta[name="theme-color"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "theme-color";
        document.head.appendChild(meta);
      }
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (!lightIcons) {
        meta.content = "#0F201A";
      } else {
        meta.content = isDark ? "#0F172A" : "#F8FAFC";
      }
    },

    dialPhoneNumber(phone) {
      if (!phone) return;
      window.location.href = `tel:${String(phone).trim()}`;
    },

    shareText(title, text) {
      if (!text) return;
      const copyFallback = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            () => showWebToast("Copied menu details to clipboard!"),
            () => showWebToast("Details ready to share")
          );
        } else {
          showWebToast("Share ready");
        }
      };
      if (navigator.share) {
        navigator.share({ title: title || "BRC Catering", text }).catch((err) => {
          if (!err || err.name !== "AbortError") copyFallback();
        });
      } else {
        copyFallback();
      }
    },

    async shareDocumentPdf(title, jsonData) {
      try {
        const json = typeof jsonData === "string" ? JSON.parse(jsonData) : jsonData;
        const safeTitle = String(title || "BRC_Document").replace(/[^a-zA-Z0-9_-]/g, "_") || "BRC_Document";
        const orderNo = json.orderNumber ? `_${json.orderNumber}` : "";
        const filename = `${safeTitle}${orderNo}.pdf`;

        const pdfBlob = await generatePdfBlob(json);
        const pdfFile = new File([pdfBlob], filename, { type: "application/pdf" });

        // Always download the PDF file for reliable desktop & mobile access
        triggerDownloadBlob(pdfBlob, filename);

        if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
          try {
            await navigator.share({
              title: title || "BRC Document",
              text: `${title || "BRC Document"} (PDF Attached)\nGenerated by BRC Inventory`,
              files: [pdfFile]
            });
          } catch (_) {
            // User dismissed native share sheet; download already succeeded
          }
        }
      } catch (err) {
        console.error("Web PDF generation failed:", err);
        showWebToast("PDF generation error: " + (err && err.message ? err.message : "Unknown error"));
      }
    },

    printDocument() {
      window.print();
    },

    saveCsvFile(base64Data, filename) {
      if (!base64Data) return;
      const cleanName = filename || `BRC-Inventory-Ledger-${Date.now()}.csv`;
      const blob = base64ToBlob(base64Data, "text/csv;charset=utf-8");
      triggerDownloadBlob(blob, cleanName);
    },

    saveJsonBackup(base64Data, filename) {
      if (!base64Data) return;
      const cleanName = filename || `BRC-Inventory-Backup-${Date.now()}.json`;
      const blob = base64ToBlob(base64Data, "application/json");
      triggerDownloadBlob(blob, cleanName);
    },

    chooseBackupFile() {
      const input = document.getElementById("importJsonFileInput");
      if (input) {
        input.value = "";
        input.click();
      }
    },

    storeBackendBackup(jsonContent) {
      if (!jsonContent) return JSON.stringify({ success: false, error: "Empty content" });
      try {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, "0");
        const filename = `BRC-Backup-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}.json`;
        const formattedDate = formatBackupDate(now);
        const sizeKb = Math.max(1, Math.round(new Blob([jsonContent]).size / 1024));

        const list = readBackupStore();
        list.unshift({
          filename,
          formattedDate,
          fileSize: `${sizeKb} KB`,
          content: jsonContent,
          timestamp: now.toISOString()
        });
        writeBackupStore(list);

        return JSON.stringify({
          success: true,
          filename,
          formattedDate,
          fileSize: `${sizeKb} KB`,
          totalBackups: Math.min(list.length, 15)
        });
      } catch (e) {
        return JSON.stringify({ success: false, error: e.message || "Storage full" });
      }
    },

    getLatestBackendBackup() {
      const list = readBackupStore();
      if (list.length > 0 && list[0].content) {
        return JSON.stringify({
          exists: true,
          filename: list[0].filename,
          formattedDate: list[0].formattedDate,
          fileSize: list[0].fileSize,
          content: list[0].content
        });
      }
      return JSON.stringify({ exists: false });
    },

    restoreLatestBackendBackup() {
      return this.getLatestBackendBackup();
    },

    listBackendBackups() {
      const list = readBackupStore().map(({ filename, formattedDate, fileSize }) => ({
        filename,
        formattedDate,
        fileSize
      }));
      return JSON.stringify(list);
    },

    checkNotificationPermission() {
      if (!("Notification" in window)) return false;
      return Notification.permission === "granted";
    },

    requestNotificationPermission() {
      if (!("Notification" in window)) {
        showWebToast("Browser notifications are not supported on this browser.");
        return;
      }
      Notification.requestPermission().then((perm) => {
        const granted = perm === "granted";
        if (granted) {
          this.showTestNotification("general");
        }
        if (typeof window.onNotificationPermissionResult === "function") {
          window.onNotificationPermissionResult(granted);
        }
      });
    },

    showTestNotification(type) {
      const messages = {
        order: ["Order Reminder: Royal Wedding Event", "Upcoming catering event tomorrow for 350 guests."],
        stock: ["Low Stock Alert: Basmati Rice", "Inventory level is critical: check low stock items."],
        overdue: ["Payment Overdue Alert", "Client balance payment is pending."],
        general: ["BRC Inventory: Notifications Active ✓", "Order, stock, and overdue payment reminder alerts are configured."]
      };
      const [title, body] = messages[(type || "general").toLowerCase()] || messages.general;
      if (!sendBrowserNotification(title, body)) {
        showWebToast(title);
      }
    },

    syncAndScheduleReminders(remindersJson, ordersJson, inventoryJson) {
      try {
        localStorage.setItem("brc_web_reminders_snapshot", JSON.stringify({
          reminders: JSON.parse(remindersJson || "{}"),
          syncedAt: new Date().toISOString()
        }));
      } catch (_) {}
    },

    requestBiometricPrompt() {
      // On web, keep the clean fingerprint/passcode card visible instead of hiding behind native prompt
      const ls = document.getElementById("lockScreen");
      if (ls) {
        ls.classList.remove("bio-prompting");
      }
    },

    requestCurrentLocation() {
      if (!navigator.geolocation) {
        if (typeof window.onNativeLocationError === "function") {
          window.onNativeLocationError("Geolocation not supported");
        }
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (typeof window.onNativeLocationReceived === "function") {
            window.onNativeLocationReceived(pos.coords.latitude, pos.coords.longitude);
          }
        },
        (err) => {
          if (typeof window.onNativeLocationError === "function") {
            window.onNativeLocationError(err.message || "Location unavailable");
          }
          showWebToast("Could not access GPS location. Tap on the map to pick.");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    },

    openGoogleMapsLocation(lat, lng, label) {
      const q = (lat && lng) ? `${lat},${lng}` : encodeURIComponent(label || "Banquet Hall");
      window.open(`https://www.google.com/maps/search/?api=1&query=${q}`, "_blank", "noopener");
    },

    openTransportApp(appName) {
      const name = String(appName || "").toLowerCase();
      if (name === "porter") {
        window.open("https://porter.in/", "_blank", "noopener");
      } else if (name === "uber") {
        window.open("https://m.uber.com/", "_blank", "noopener");
      } else {
        window.open("https://maps.google.com/", "_blank", "noopener");
      }
    },

    getDeviceGoogleAccounts() {
      try {
        const raw = localStorage.getItem(GOOGLE_ACCOUNTS_KEY);
        if (raw) return raw;
      } catch (_) {}
      return JSON.stringify([
        { name: "Gladson Menezes", email: "gladson.menezes@gmail.com" },
        { name: "Vipin Menezes", email: "vipin.menz@gmail.com" }
      ]);
    },

    closeApp() {
      showWebToast("You are on the home Orders screen.");
    }
  };
})();
