export const handlePrint = (data: any) => {
  // 1. Format Date
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const dateStr = formatDate(data.registrationDate);

  // 2. Prepare Data Lists
  const sellers = data.sellers?.length ? data.sellers : [{ name: '', fatherName: '', address: '', uid: '' }];
  const buyers = data.buyers?.length ? data.buyers : [{ name: '', fatherName: '', address: '', uid: '' }];
  const witnesses = data.witnesses?.length ? data.witnesses : [{ name: '', fatherName: '', address: '', uid: '' }];

  // 3. Dynamic Height Calculation
  const totalParties = sellers.length + buyers.length;
  // Adjusted available height slightly to ensure fit with larger text
  const AVAILABLE_TABLE_HEIGHT_MM = 135; 
  
  let calculatedHeight = Math.floor(AVAILABLE_TABLE_HEIGHT_MM / totalParties);
  if (calculatedHeight > 65) calculatedHeight = 65; 
  if (calculatedHeight < 30) calculatedHeight = 30; 

  const rowHeightStyle = `height: ${calculatedHeight}mm;`;

  // 4. Row Generator Helper
  const generateRows = (items: any[], typeLabel: string, startIndex: number) => {
    return items.map((item: any, idx: number) => `
      <tr style="${rowHeightStyle}">
        <td class="col-sr">${startIndex + idx + 1}.</td>
        
        <td class="col-details">
          <div class="name">${item.name || ''}</div>
          <div class="detail-row">${item.fatherName || ''}</div>
          <div class="detail-row">${item.address || ''}</div>
          <div class="uid">(UID: ${item.uid || ''})</div>
        </td>
        
        <td class="col-type">
          ${typeLabel}<br/>
          ${items.length > 1 ? idx + 1 : ''}
        </td>
        
        <td class="col-photo">
          ${item.photoUrl 
            ? `<div class="photo-box"><img src="${item.photoUrl}" /></div>` 
            : `<div class="photo-placeholder">AFFIX PHOTO</div>`
          }
        </td>
        <td class="col-sign"></td>
      </tr>
    `).join('');
  };

  // 5. Witness Rows
  const generateWitnessRows = (items: any[]) => {
    return items.map((item: any, idx: number) => `
      <tr style="height: 35mm;"> 
        <td class="col-sr">${idx + 1}.</td>
        <td class="col-details">
          <div class="name">${item.name || ''}</div>
          <div class="detail-row">${item.fatherName || ''}</div>
          <div class="detail-row">${item.address || ''}</div>
          <div class="uid">(UID: ${item.uid || ''})</div>
        </td>
        <td class="col-type">Witness ${idx + 1}</td>
        <td class="col-photo">
          ${item.photoUrl 
            ? `<div class="photo-box"><img src="${item.photoUrl}" /></div>` 
            : `<div class="photo-placeholder">AFFIX PHOTO</div>`
          }
        </td>
        <td class="col-sign"></td>
      </tr>
    `).join('');
  };

  // 6. The HTML Template
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Entry ${data.entryNumber}</title>
      <style>
        @page { size: A4; margin: 10mm; }
        
        body { 
          font-family: 'Times New Roman', serif; 
          margin: 0; padding: 0; 
          box-sizing: border-box;
          -webkit-print-color-adjust: exact; 
        }

        .container { 
          width: 190mm; 
          margin: 0 auto; 
          height: 275mm; 
          position: relative;
        }
        
        /* HEADER */
        .header { 
          display: flex; justify-content: space-between; align-items: flex-end; 
          border-bottom: 2px solid black; padding-bottom: 5px; margin-bottom: 10px; 
          height: 30mm;
        }
        .header-col { flex: 1; font-size: 14px; line-height: 1.4; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .bold { font-weight: bold; }
        
        h2 { 
          text-align: center; text-transform: uppercase; 
          text-decoration: underline; font-size: 16px; margin: 10px 0; 
        }
        
        table { 
          width: 100%; border-collapse: collapse; table-layout: fixed; 
          border: 1px solid black; 
        }
        th, td { 
          border: 1px solid black; 
          /* CRITICAL: Centers content vertically in all cells */
          vertical-align: middle; 
          font-size: 13px;
        }
        th { background-color: #f0f0f0; height: 10mm; padding: 4px; }
        
        /* COLUMN WIDTHS */
        .col-sr { width: 6%; text-align: center; font-weight: bold; }
        
        /* --- UPDATED DETAILS STYLING --- */
        .col-details { 
          width: 42%; 
          /* Vertically center */
          vertical-align: middle; 
          /* Horizontally center */
          text-align: center; 
          padding: 5px;
        } 
        
        /* Larger Font Sizes for Visibility */
        .name { 
            font-weight: bold; 
            text-transform: uppercase; 
            font-size: 18px; /* Larger Name */
            margin-bottom: 6px; 
        }
        .detail-row { 
            line-height: 1.4; 
            font-size: 15px; /* Larger Details */
            margin-bottom: 2px;
        }
        .uid { 
            margin-top: 6px; 
            font-weight: bold; 
            font-size: 14px; /* Larger UID */
        }
        /* ------------------------------- */
        
        .col-type { width: 17%; text-align: center; font-weight: bold; text-transform: uppercase; font-size: 12px; } 
        
        .col-photo { 
          width: 15%; 
          text-align: center; 
          padding: 1px; 
        }
        
        .col-sign { width: 20%; }
        
        /* PHOTO BOX */
        .photo-box {
          width: 100%; 
          height: 100%;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        img { 
          width: 100%; 
          height: 100%; 
          object-fit: contain; 
          display: block; 
        }
        .photo-placeholder {
          width: 100%; height: 100%; min-height: 80px;
          border: 1px dashed #ccc;
          display: flex; align-items: center; justify-content: center;
          font-size: 9px; color: #999; text-align: center;
        }
      </style>
    </head>
    <body>
      <div class="container">
        
        <div class="header">
          <div class="header-col">
            <div><span class="bold">Entry No.:</span> ${data.entryNumber || '____'}</div>
            <div><span class="bold">Reg. Year:</span> ${data.registrationYear || '2026'}</div>
          </div>
          <div class="header-col text-center">
            <div><span class="bold">Date:</span> ${dateStr}</div>
          </div>
          <div class="header-col text-right">
            <div><span class="bold">Book No.:</span> ${data.bookNumber || '1'}</div>
          </div>
        </div>

        <h2>Document Registration</h2>
        <table>
          <thead>
            <tr>
              <th class="col-sr">Sr.No</th>
              <th class="col-details">Party Name And Address</th>
              <th class="col-type">Party Type</th>
              <th class="col-photo">Photo</th>
              <th class="col-sign">Signature / Thumb</th>
            </tr>
          </thead>
          <tbody>
            ${generateRows(sellers, 'SELLER', 0)}
            ${generateRows(buyers, 'PURCHASER', sellers.length)}
          </tbody>
        </table>

        <div style="margin-top: auto;">
          <h2>Witness</h2>
          <table>
            <thead>
              <tr>
                <th class="col-sr">Sr.No</th>
                <th class="col-details">Witness Name</th>
                <th class="col-type">Witness</th>
                <th class="col-photo">Photo</th>
                <th class="col-sign">Signature</th>
              </tr>
            </thead>
            <tbody>
              ${generateWitnessRows(witnesses)}
            </tbody>
          </table>
        </div>

      </div>
      <script>
        window.onload = function() { window.print(); }
      </script>
    </body>
    </html>
  `;

  const printWindow = window.open('', '_blank', 'width=900,height=900');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  } else {
    alert("Popups are blocked. Please allow them to print.");
  }
};