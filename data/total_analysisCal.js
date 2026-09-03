import { groupAnalysisData } from "./analysis.js";

export let totalInfo = JSON.parse(localStorage.getItem('totalInfo')) || [];

export function saveTotalToStorage(){
  localStorage.setItem('totalInfo', JSON.stringify(totalInfo))
}

export function deleteInfo(delIndex){
  totalInfo = totalInfo.filter((info, i) => i !== delIndex);

  saveTotalToStorage();
}

export function updateTotalAnalysis(groupId, monthId){
  let disbusment = 0;
  let savings = 0;
  let repayment = 0;
  let dayCal = {
    1: {sav: 0, inst: 0, withdr: 0}, 
    2: {sav: 0, inst: 0, withdr: 0}, 
    3: {sav: 0, inst: 0, withdr: 0}, 
    4: {sav: 0, inst: 0, withdr: 0}, 
    5: {sav: 0, inst: 0, withdr: 0}, 
    6: {sav: 0, inst: 0, withdr: 0}, 
    7: {sav: 0, inst: 0, withdr: 0}, 
    8: {sav: 0, inst: 0, withdr: 0}, 
    9: {sav: 0, inst: 0, withdr: 0}, 
    10: {sav: 0, inst: 0, withdr: 0}, 
    11: {sav: 0, inst: 0, withdr: 0}, 
    12: {sav: 0, inst: 0, withdr: 0}, 
    13: {sav: 0, inst: 0, withdr: 0}, 
    14: {sav: 0, inst: 0, withdr: 0}, 
    15: {sav: 0, inst: 0, withdr: 0}, 
    16: {sav: 0, inst: 0, withdr: 0}, 
    17: {sav: 0, inst: 0, withdr: 0}, 
    18: {sav: 0, inst: 0, withdr: 0}, 
    19: {sav: 0, inst: 0, withdr: 0}, 
    20: {sav: 0, inst: 0, withdr: 0}, 
    21: {sav: 0, inst: 0, withdr: 0}, 
    22: {sav: 0, inst: 0, withdr: 0}, 
    23: {sav: 0, inst: 0, withdr: 0}, 
    24: {sav: 0, inst: 0, withdr: 0}, 
    25: {sav: 0, inst: 0, withdr: 0}, 
    26: {sav: 0, inst: 0, withdr: 0}, 
    27: {sav: 0, inst: 0, withdr: 0}, 
    28: {sav: 0, inst: 0, withdr: 0}, 
    29: {sav: 0, inst: 0, withdr: 0}, 
    30: {sav: 0, inst: 0, withdr: 0}, 
    31: {sav: 0, inst: 0, withdr: 0}
  };
  let daysHTML = '';
  
  groupAnalysisData[groupId][monthId].forEach(data => {
    const {amount, savBal, loanBal, serviceCharge, prevLoan, days} = data;

    disbusment += amount;
    savings += Number(savBal);
    
    for(let i = 1; i <= 31; i++){
      dayCal[i].sav += Number(days[i].saving);
      dayCal[i].inst += Number(days[i].installment);
      repayment += Number(days[i].installment);
    }
  });
  
  totalInfo[groupId][monthId].disbusments = disbusment;
  totalInfo[groupId][monthId].savings = savings;
  totalInfo[groupId][monthId].repayments = repayment;

  for(let i = 1; i <= 31; i++){
    totalInfo[groupId][monthId].days[i].saving = dayCal[i].sav;
    totalInfo[groupId][monthId].days[i].installment = dayCal[i].inst;

    daysHTML += `
      <td>${dayCal[i].sav}</td>
      <td>${dayCal[i].inst}</td>
      <td>${dayCal[i].withdr}</td>
    `;
  }
  
  const html = `
    <td>Total</td>
    <td></td>
    <td>${disbusment}</td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    ${daysHTML}
    <td></td>
    <td>${savings}</td>
    <td></td>
    <td>${repayment}</td>
    <td></td>
    <td></td>
  `;

  document.querySelector('.js-total-info')
    .innerHTML = html;

  saveTotalToStorage();
}