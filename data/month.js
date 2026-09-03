import { totalInfo } from "./total_analysisCal.js";

export let monthData = JSON.parse(localStorage.getItem('monthData')) || [];

export function saveMonthToStorage(){
  localStorage.setItem('monthData', JSON.stringify(monthData))
}

export function deleteMonth(delIndex){
  monthData = monthData.filter((month, i) => i !== delIndex);

  saveMonthToStorage();
};

export function updateMonthProperty(groupId, monthId, groupAnalysisData){
  monthData[groupId].forEach(month => {
    const {disbusments, repayments, savings} = totalInfo[groupId][monthId];

    if(month.id === monthId){
      month.client = groupAnalysisData[groupId][monthId].length;
      month.disbusments = disbusments;
      month.repayments = repayments;
      month.savings = savings;

      document.querySelector('.analysis-month').textContent = month.name;
    }
  });

  saveMonthToStorage()
}