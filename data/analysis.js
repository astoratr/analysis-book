export let groupAnalysisData = JSON.parse(localStorage.getItem('groupAnalysisData')) || [];

export function saveAnalysisToStorage(){
  localStorage.setItem('groupAnalysisData', JSON.stringify(groupAnalysisData))
}

export function deleteAnalysis(delIndex){
  groupAnalysisData = groupAnalysisData.filter((analysis, i) => i !== delIndex);

  saveAnalysisToStorage();
};

export function deleteMember(groupId, monthId, memId){
  groupAnalysisData[groupId][monthId] = groupAnalysisData[groupId][monthId].filter(data => data.id !== memId);

  saveAnalysisToStorage();
}

export function addMember(newMember, serviceCharge, actRepay, loan, saving, groupId, monthId){
  if(newMember){
    groupAnalysisData[groupId][monthId].push({
      name: newMember,
      date: '',
      amount: 0,
      initialSav: 0,
      serviceCharge: serviceCharge || 0,
      actRepay: actRepay || 0,
      days: {
        1: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        2: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        3: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        4: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        5: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        6: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        7: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        8: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        9: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        10: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        11: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        12: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        13: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        14: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        15: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        16: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        17: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        18: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        19: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        20: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        21: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        22: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        23: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        24: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        25: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        26: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        27: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        28: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        29: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        30: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
        31: {
          saving: 0,
          installment: 0,
          withdr: 0,
        },
      },
      savBal: 0,
      loanBal: 0,
      totalInstal: 0,
      prevLoan: loan,
      prevSaving: saving, 
      id: crypto.randomUUID(),
    });
  };

  saveAnalysisToStorage();
};

/* export function updateMember(groupId, monthId, memberId){
  const {name, serviceCharge, details} = groupAnalysisData[groupId][monthId][memberId];


  details.phoneNo = '07012976338';

  saveAnalysisToStorage();
} */