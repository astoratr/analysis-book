import { groupAnalysisData } from "./analysis.js";

export function calculateAnalysis(groupId, monthId){
  groupAnalysisData[groupId][monthId].forEach(data => {
    const {id} = data;
    const dateValue = document.querySelector(`.js-date-${id}`).textContent;
    const amountValue = document.querySelector(`.js-amount-${id}`).textContent;
    const serviceCharge = document.querySelector(`.js-service-${id}`);
    const actRepay = document.querySelector(`.js-repay-${id}`);
    const loanBal = document.querySelector(`.js-loanBal-${id}`);
    const savings = document.querySelector(`.js-saving-${id}`);
    const savingBal = document.querySelector(`.js-savBal-${id}`);
    const prevLoan = Number(document.querySelector(`.js-prevLoan-${id}`).textContent);
    const prevSaving = Number(document.querySelector(`.js-prevSaving-${id}`).textContent);
    const totalInstal = document.querySelector(`.js-totalInst-${id}`);

    let amount = Number(amountValue);

    serviceCharge.textContent = amount === 0 ? serviceCharge.textContent : amount + (amount * 0.15);

    savings.textContent = amount * 0.1;

    const charges = Number(serviceCharge.textContent)
    const saves = Number(savings.textContent)

    actRepay.textContent = amount === 0 ? actRepay.textContent : charges / 23;
    loanBal.textContent = amount === 0 ? prevLoan : charges + prevLoan;
    savingBal.textContent = prevSaving === 0 ? saves : prevSaving;

    
    data.date = dateValue;
    data.amount = amount;
    data.initialSav = savings.textContent;
    data.serviceCharge = serviceCharge.textContent;
    data.actRepay = actRepay.textContent;
    data.savBal = savingBal.textContent;
    data.loanBal = loanBal.textContent;
  });
};

export function calculateSavInst(groupId, monthId){
  groupAnalysisData[groupId][monthId].forEach(data => {
    const {id, days} = data;
    const savingBal = document.querySelector(`.js-savBal-${id}`)
    const loanBal = document.querySelector(`.js-loanBal-${id}`);
    const actRepay = document.querySelector(`.js-repay-${id}`).textContent;
    
    for(let i = 1; i <= 31; i++){
      const savings = Number(document.querySelector(`.js-sav-${i}-${id}`).textContent);
      const installment = document.querySelector(`.js-inst-${i}-${id}`);
      const withdraw = Number(document.querySelector(`.js-withdr-${i}-${id}`).textContent);
      
      savingBal.textContent = Number(savingBal.textContent) + (savings - withdraw);
      loanBal.textContent = Number(loanBal.textContent) - Number(installment.textContent);

      days[i].saving = savings;
      days[i].installment = installment.textContent;
      days[i].withdr = withdraw;

      data.savBal = savingBal.textContent;
      data.loanBal = loanBal.textContent;
      
      if(Number(installment.textContent) < Number(actRepay)){
        installment.style.color = 'red';
        setTimeout(() => {
          installment.style.color = 'black';
        }, 1200)  
      }
    };    
    
    calculateTotalInst(data)
  });

};

function calculateTotalInst(data){
  const {id, serviceCharge, loanBal, actRepay} = data;
  const totalInstal = document.querySelector(`.js-totalInst-${id}`);
  const prevLoan = Number(document.querySelector(`.js-prevLoan-${id}`).textContent);

  totalInstal.textContent = (Number(serviceCharge) - Number(loanBal)) / Number(actRepay) || 0;

  data.totalInstal = totalInstal.textContent;
}

//totalInstal.textContent = ((Number(serviceCharge) - (Number(loanBal) + prevLoan)) / Number(actRepay)) || 0;