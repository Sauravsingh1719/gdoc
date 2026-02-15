export const printRentAgreement = (data: any) => {
  // Helper to format dates like "14th day of February, 2026"
  const formatLegalDate = (d: string) => {
    if(!d) return "__________";
    const date = new Date(d);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  const getDay = (d: string) => new Date(d).getDate();
  const getMonth = (d: string) => new Date(d).toLocaleDateString('en-GB', { month: 'long' });
  const getYear = (d: string) => new Date(d).getFullYear();

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Rent Agreement - ${data.tenant.name}</title>
      <style>
        @page { size: A4; margin: 15mm 15mm 15mm 15mm; }
        body { font-family: 'Times New Roman', serif; font-size: 14px; line-height: 1.6; text-align: justify; }
        h1 { text-align: center; text-decoration: underline; font-size: 18px; font-weight: bold; margin-bottom: 20px; }
        .bold { font-weight: bold; }
        .center { text-align: center; }
        .section { margin-bottom: 15px; }
        .indent { text-indent: 30px; }
        .uppercase { text-transform: uppercase; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        td { padding: 10px; vertical-align: top; }
        .signature-block { margin-top: 40px; page-break-inside: avoid; }
      </style>
    </head>
    <body>

      <h1>RENTAL AGREEMENT</h1>

      <div class="section indent">
        This RENTAL AGREEMENT is executed at <span class="bold uppercase">${data.executionPlace}</span> on this <span class="bold">${getDay(data.executionDate)}</span> day of <span class="bold">${getMonth(data.executionDate)}</span>, <span class="bold">${getYear(data.executionDate)}</span> by and between:
      </div>

      <div class="section">
        <span class="bold uppercase">${data.owner.name}</span>, S/o or D/o. ${data.owner.fatherName}, R/o ${data.owner.address} (hereinafter jointly and severally called the "OWNER", which expression shall include their heirs, legal representatives, successors and assigns) of the ONE PART:
      </div>

      <div class="center bold">AND</div>

      <div class="section">
        <span class="bold uppercase">${data.tenant.name}</span>, S/o or D/o. ${data.tenant.fatherName}, Working/Studying at ${data.tenant.officeAddress}, having a permanent address at ${data.tenant.permanentAddress} (hereinafter called the "TENANT", which expression shall include its legal representatives, successors and assigns) of the OTHER PART.
      </div>

      <div class="section indent">
        WHEREAS the Owner is the absolute owner of the property situated at <span class="bold">${data.propertyAddress}</span> as detailed in Annexure-I, hereinafter referred to as "Demised Premises".
      </div>
      
      <div class="section indent">
        WHEREAS the Tenant has requested the Owner to grant Rent with respect to the Schedule Premises and the Owner has agreed to rent out to the Tenant the Property with two-wheeler and four-wheeler parking space in the ground floor for residential purposes only, on the following terms and conditions:
      </div>

      <div class="bold" style="margin-top: 20px;">NOW THIS DEED WITNESSETH AS FOLLOWS:</div>

      <ol>
        <li>The rent in respect of the "Demised Premises" shall commence from <span class="bold">${formatLegalDate(data.startDate)}</span> and shall be valid till <span class="bold">${formatLegalDate(data.endDate)}</span>. Thereafter, the same may be extended further on mutual consent of both the parties.</li>
        
        <li>That the Tenant shall pay to the Owner a monthly rent of <span class="bold">Rs. ${data.monthlyRent}/-</span>, excluding electricity and water bill. The rent shall be paid on or before 7th day of each month without fail.</li>
        
        <li>That the Tenant shall pay to the Owner a monthly maintenance charge of <span class="bold">Rs. ${data.maintenanceFee}/-</span> towards the maintenance of Generator & Elevator, Salaries towards guards, etc.</li>
        
        <li>That the Tenant shall pay for the running cost of elevator and generator separately to the Owner.</li>
        
        <li>That during the Rent period, the Tenant shall pay for the use of electricity and water as per bills received from the authorities concerned directly.</li>
        
        <li>The Tenant will pay to the Owner an interest-free refundable security deposit of <span class="bold">Rs. ${data.securityAmount}/-</span> vide cheque no <span class="bold">${data.chequeNo || 'N/A'}</span> dated <span class="bold">${formatLegalDate(data.chequeDate)}</span> at the time of signing the Rent Agreement. The said amount shall be refunded by the Owner to the Tenant at the time of handing over possession.</li>
        
        <li>That all the sanitary, electrical and other fittings and fixtures and appliances in the premises shall be handed over from the Owner to the Tenant in good working condition.</li>
        
        <li>That the Tenant shall not sublet, assign or part with the demised premises in whole or part thereof to any person in any circumstances whatsoever.</li>
        
        <li>That the day-to-day minor repairs will be the responsibility for the Tenant at his/her own expense. However, any structural or major repairs shall be carried out by the Owner.</li>
        
        <li>That no structural additions or alterations shall be made by the Tenant in the premises without the prior written consent of the Owner.</li>
        
        <li>That the Owner shall hold the right to visit in person or through his authorized agent(s) to enter upon the demised premises for inspection (not exceeding once in a month).</li>
        
        <li>That this Rent Agreement can be terminated before the expiry of this tenancy period by serving One month prior notice in writing by either party.</li>
        
        <li>That the Tenant shall maintain the Demised Premises in good and tenable condition.</li>
        
        <li>In case of any dispute to this agreement and the clauses herein, the same will be settled in the jurisdiction of the ${data.executionPlace} civil courts.</li>
      </ol>

      <div style="page-break-before: always;"></div>
      
      <h1 class="uppercase">ANNEXURE-I</h1>
      <div class="section">
        The property at <span class="bold">${data.propertyAddress}</span>, consisting of <span class="bold">${data.bedrooms}</span> bedrooms, living room, family lounge, kitchen, servant room and inbuilt fittings & fixtures and inventory of:
      </div>
      <ul>
        <li>Number of Fans: <span class="bold">${data.fans}</span></li>
        <li>Number of CFL Lights: <span class="bold">${data.lights}</span></li>
        <li>Number of Geysers: <span class="bold">${data.geysers}</span></li>
        <li>Number of Mirrors: <span class="bold">${data.mirrors}</span></li>
      </ul>

      <div class="section bold" style="margin-top: 30px;">
        IN WITNESS WHEREOF BOTH PARTIES AGREES AND SIGNS THIS AGREEMENT ON THIS DAY AND YEAR
      </div>

      <table class="signature-block">
        <tr>
          <td>
            <div class="bold">WITNESSES:</div>
            <br/><br/>
            1. <span class="bold uppercase">${data.witness1?.name || ''}</span><br/>
            ${data.witness1?.address || ''}
            <br/><br/><br/>
            2. <span class="bold uppercase">${data.witness2?.name || ''}</span><br/>
            ${data.witness2?.address || ''}
          </td>
          <td style="text-align: right;">
             <br/><br/>
             ______________________<br/>
             <span class="bold uppercase">${data.owner.name}</span><br/>
             (OWNER)
             <br/><br/><br/><br/>
             ______________________<br/>
             <span class="bold uppercase">${data.tenant.name}</span><br/>
             (TENANT)
          </td>
        </tr>
      </table>

      <script>window.onload = function() { window.print(); }</script>
    </body>
    </html>
  `;

  const win = window.open('', '_blank', 'width=900,height=900');
  if(win) {
      win.document.write(htmlContent);
      win.document.close();
  }
};