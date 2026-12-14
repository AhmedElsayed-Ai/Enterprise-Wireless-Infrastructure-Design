// Offline verification of historical academic estimate, not current prices.
// Deliberately scoped to the simple, unquoted CSV format shipped in this repo.
import { readFileSync } from "node:fs";

function validateBudget(budgetText,vendorText) {
  const rows=budgetText.trim().split(/\r?\n/).slice(1).map(line=>line.split(","));
  const items=rows.filter(r=>r[1]!=="");
  const subtotal=items.reduce((sum,r)=>{
    const calculated=Number(r[1])*Number(r[2]);
    if(calculated!==Number(r[3])) throw Error("Line total mismatch: "+r[0]);
    return sum+calculated;
  },0);
  const get=name=>Number(rows.find(r=>r[0]===name)[3]);
  const tax=Math.round(subtotal*0.13);
  if(subtotal!==get("Subtotal")||tax!==get("HST (13 percent)")||subtotal+tax!==get("Total with HST")) throw Error("Budget totals do not reconcile");
  const vendors=vendorText.trim().split(/\r?\n/).slice(1).map(line=>line.split(",")).map(r=>{
    const total=Number(r[2])*Number(r[3]);
    if(total!==Number(r[4])) throw Error("Vendor total mismatch: "+r[0]);
    return {vendor:r[0],model:r[1],total};
  });
  return {subtotal,tax,total:subtotal+tax,vendors};
}

const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
console.log(JSON.stringify(validateBudget(read("evidence/budget-estimate-cad.csv"),read("evidence/vendor-comparison-cad.csv")),null,2));
