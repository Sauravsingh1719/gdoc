import React from 'react';

const PrintableDocument = ({ data }: { data: any }) => {
  
  const mainParties = [
    ...(data.sellers || []).map((s: any) => ({ ...s, type: 'Seller' })),
    ...(data.buyers || []).map((b: any) => ({ ...b, type: 'Purchaser' }))
  ];

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div 
      id="printable-section" 
      className="bg-white text-black font-serif text-sm leading-tight relative 
                 w-[210mm] min-h-[297mm] p-[10mm] md:p-[15mm] mx-auto 
                 print:w-[210mm] print:h-auto print:mx-0 print:p-[10mm]"
    >
      
      {}
      <div className="grid grid-cols-3 items-end border-b-2 border-black pb-2 mb-6">
        <div className="space-y-1 text-left">
           <div className="flex items-center gap-2">
             <span className="font-bold">Entry No.:</span> 
             <span>{data.entryNumber || '____'}</span>
           </div>
           <div className="flex items-center gap-2">
             <span className="font-bold">Reg. Year:</span> 
             <span>{data.registrationYear || '2026'}</span>
           </div>
        </div>

        <div className="text-center pb-1">
           <span className="font-bold mr-2">Date:</span> 
           <span>{formatDate(data.registrationDate)}</span>
        </div>

        <div className="text-right pb-1">
           <span className="font-bold mr-2">Book No.:</span> 
           <span>{data.bookNumber || '1'}</span>
        </div>
      </div>

      {}
      <h2 className="text-center font-bold text-lg mb-4 uppercase underline underline-offset-4 decoration-2">Document Registration</h2>
      
      <table className="w-full border-collapse border border-black mb-10 table-fixed">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-black p-2 w-[8%] text-center">Sr.No</th>
            <th className="border border-black p-2 w-[42%] text-left">Party Name And Address</th>
            <th className="border border-black p-2 w-[15%] text-center">Party Type</th>
            <th className="border border-black p-2 w-[15%] text-center">Photo</th>
            <th className="border border-black p-2 w-[20%] text-center">Signature / Thumb</th>
          </tr>
        </thead>
        <tbody>
          {mainParties.map((person: any, idx: number) => (
            <tr key={idx} className="h-36">
              <td className="border border-black p-2 text-center align-top pt-4 font-bold">{idx + 1}.</td>
              <td className="border border-black p-2 align-top pt-4 whitespace-pre-line leading-6 break-words">
                <span className="font-bold uppercase text-base block mb-1">{person.name}</span>
                <span className="block">S/O {person.fatherName}</span>
                <span className="block">R/O {person.address}</span>
                <span className="block mt-1 font-semibold">(UID: {person.uid})</span>
              </td>
              <td className="border border-black p-2 text-center align-middle font-bold uppercase">{person.type}</td>
              <td className="border border-black p-1 align-middle text-center">
                 {person.photoUrl ? (
                   <img src={person.photoUrl} className="w-20 h-24 object-contain mx-auto border border-gray-300"/>
                 ) : (
                   <div className="w-full h-24 mx-auto border border-dashed border-gray-400 flex items-center justify-center text-[10px] text-gray-400 px-1 text-center">AFFIX PHOTO</div>
                 )}
              </td>
              <td className="border border-black p-2 align-bottom text-center"></td>
            </tr>
          ))}
        </tbody>
      </table>

      {}
      <h2 className="text-center font-bold text-lg mb-4 uppercase underline underline-offset-4 decoration-2">Witness</h2>
      
      <table className="w-full border-collapse border border-black table-fixed">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-black p-2 w-[8%] text-center">Sr.No</th>
            <th className="border border-black p-2 w-[42%] text-left">Witness Name</th>
            <th className="border border-black p-2 w-[15%] text-center">Witness</th>
            <th className="border border-black p-2 w-[15%] text-center">Photo</th>
            <th className="border border-black p-2 w-[20%] text-center">Signature</th>
          </tr>
        </thead>
        <tbody>
          {(data.witnesses || []).map((witness: any, idx: number) => (
            <tr key={idx} className="h-36">
              <td className="border border-black p-2 text-center align-top pt-4 font-bold">{idx + 1}.</td>
              <td className="border border-black p-2 align-top pt-4 whitespace-pre-line leading-6 break-words">
                <span className="font-bold uppercase text-base block mb-1">{witness.name}</span>
                <span className="block">S/O {witness.fatherName}</span>
                <span className="block">R/O {witness.address}</span>
                <span className="block mt-1 font-semibold">(UID: {witness.uid})</span>
              </td>
              <td className="border border-black p-2 text-center align-middle font-bold uppercase">Witness {idx+1}</td>
              <td className="border border-black p-1 align-middle text-center">
                 {witness.photoUrl ? (
                   <img src={witness.photoUrl} className="w-20 h-24 object-contain mx-auto border border-gray-300"/>
                 ) : (
                   <div className="w-full h-24 mx-auto border border-dashed border-gray-400 flex items-center justify-center text-[10px] text-gray-400 px-1 text-center">AFFIX PHOTO</div>
                 )}
              </td>
              <td className="border border-black p-2 align-bottom text-center"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PrintableDocument;