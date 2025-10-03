// export async function fetchGoogleSheets(sheetUrl) {
//   const res = await fetch(sheetUrl);
//   const text = await res.text();

//   // Convert CSV to array of objects
//   const rows = text.split("\n").map(row => row.split(","));
//   const headers = rows.shift();

//   return rows.map(row => {
//     const obj = {};
//     headers.forEach((header, i) => {
//       obj[header.trim()] = row[i] ? row[i].trim() : "";
//     });
//     return obj;
//   });
// }
