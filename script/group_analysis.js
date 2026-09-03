import { groupAnalysisData, saveAnalysisToStorage, addMember, deleteMember } from "../data/analysis.js";
import { calculateAnalysis, calculateSavInst } from "../data/analysisCal.js";
import { updateGroupProperty } from "../data/group.js";
import { addMemberDetails, deleteDetails, memDetails, saveMemDetailsToStorage } from "../data/member.js";
import { updateMonthProperty } from "../data/month.js";
import { updateTotalAnalysis} from "../data/total_analysisCal.js";

const url = new URL(location.href);
const groupId = Number(url.searchParams.get('groupId'));
const monthId = Number(url.searchParams.get('monthId'));


document.querySelector('.js-exit')
  .addEventListener('click', () => {
    location.href = `month_selection.html?groupId=${groupId}`
  });

document.querySelector('.js-menu')
  .addEventListener('click', () => {
    const nav = document.querySelector('nav');
    const body = document.body;

    if(nav.classList.contains('displayNone')){
      nav.classList.remove('displayNone')
      body.style.paddingLeft = '210px'
    }else{
      nav.classList.add('displayNone')
      body.style.paddingLeft = '8px'
    }
  });

const add = document.querySelector('.add');
const updateMem = document.querySelector('.update');
const newMemberInput = document.querySelector('.new_member_input');
const saveAnalysis = document.querySelector('.save');

updateAnalysisData();
updateGroupProperty(groupId)
updateMonthProperty(groupId, monthId, groupAnalysisData)
daysInfoHTML();
updateTotalAnalysis(groupId, monthId);

function daysInfoHTML (){
  let daysInfo = '';
  for(let i = 1; i <= 31; i++){
    daysInfo += `
      <td>Sav.</td>
      <td>Inst.</td>
      <td>Withdr.</td>
    `
  };

  const daysInfoHTML = `
    <td></td>
    <td>d/m/yyyy</td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    ${daysInfo}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
  `;

  document.querySelector('.js-day-info')
    .innerHTML = daysInfoHTML;
}

function updateAnalysisData(){
  let dataHTML = '';
  let daysHTML = '';
  let memberHTML = '';

  groupAnalysisData[groupId][monthId].forEach((data, index) => {
    const {name, date, amount, initialSav, serviceCharge, actRepay, days, savBal, loanBal, totalInstal, prevLoan, prevSaving, id} = data;

    for(let i = 1; i <= 31; i++){
      daysHTML += `
        <td contenteditable="" class="js-sav-${i}-${id}">${days[i].saving}</td>
        <td contenteditable="" class="js-inst-${i}-${id}">${days[i].installment}</td>
        <td contenteditable="" class="js-withdr-${i}-${id}">${days[i].withdr}</td>
      `;
    };

    dataHTML += `
      <tr style="height: 38px">
        <td style="position: sticky; left: -10px; background-color: #D6EEEE;">${index + 1}</td>
        <td contenteditable="" class="js-date-${id}">${date}</td>
        <td contenteditable="" class="js-amount-${id}">${amount}</td>
        <td class="js-saving-${id}">${initialSav}</td>
        <td class="js-service-${id}">${serviceCharge}</td>
        <td class="js-repay-${id}">${actRepay}</td>
        <td></td>
        ${daysHTML}
        <td></td>
        <td class="js-savBal-${id}">${savBal}</td>
        <td></td>
        <td class="js-loanBal-${id}">${loanBal}</td>
        <td></td>
        <td class="js-totalInst-${id}">${totalInstal}</td>
        <td></td>
        <td class="js-prevLoan-${id}">${prevLoan || 0}</td>
        <td></td>
        <td class="js-prevSaving-${id}">${prevSaving || 0}</td>
      </tr>
    `;

    memberHTML += `
      <div class="memInfo">
        <p>${index + 1}. <span contenteditable="" class="js-memInfo" data-mem-id="${id}">${name}</span></p>
        <div class="memSetting js-memSetting-${id}" data-setting-id="${id}">
          <div class="js-saveMem-${id}">&#128397 Save</div>
          <div class="js-memdetail-${id}">&#128397 Details</div>
          <div style="background-color: darkred;" class="js-deleteMem-${id}">&#9986 Delete</div>
        </div>
      </div>
    `;

    daysHTML = '';
  });

  document.querySelector('.js-member-container')
    .innerHTML = memberHTML;
  document.querySelector('.js-data-container')
    .innerHTML = dataHTML;
  document.querySelector('.total-member')
    .textContent = groupAnalysisData[groupId][monthId].length;

  analysisActions();
};

function analysisActions(){
  add.addEventListener('click', () => {
    updateMem.classList.add('display');
    add.classList.add('displayNone');
    newMemberInput.classList.add('display')
  });

  saveAnalysis.addEventListener('click', () => {
    saveAnalysis.textContent = 'Saving...';
    setTimeout(() => {
      saveAnalysis.textContent = 'Saved'
    }, 1300);
    setTimeout(() => {
      saveAnalysis.textContent = 'Save'
    }, 2300);

    calculateAnalysis(groupId, monthId);
    calculateSavInst(groupId, monthId);
    updateTotalAnalysis(groupId, monthId);
    updateMonthProperty(groupId, monthId, groupAnalysisData);
    updateGroupProperty(groupId)

    saveAnalysisToStorage();
  });

  document.querySelectorAll(`.js-memInfo`)
    .forEach( (mem, index) => {
      const {memId} = mem.dataset;
      const memSetting = document.querySelector(`.js-memSetting-${memId}`);

      mem.addEventListener('click', () => {
        let active;
        const inactive = [];

        document.querySelectorAll('.memSetting')
          .forEach(mem => {
            const {settingId} = mem.dataset;

            if(memId === settingId){
              active = settingId;
            }else{
              inactive.push(settingId)
            }
          });

          displaySettings(active, inactive)
      });

      document.querySelector(`.js-saveMem-${memId}`)
        .addEventListener('click', () => {
          groupAnalysisData[groupId][monthId].forEach(data => {
            if(data.id === memId){
              data.name = mem.textContent;
            };
          });

          memDetails[groupId][monthId][index].name = mem.textContent;

          saveAnalysisToStorage();
          saveMemDetailsToStorage();

          memSetting.classList.remove('displayFlex')
        });
      
      document.querySelector(`.js-deleteMem-${memId}`)
        .addEventListener('click', () => {
          deleteMember(groupId, monthId, memId);
          deleteDetails(groupId, monthId, index)

          updateAnalysisData();
          calculateAnalysis(groupId, monthId);
          calculateSavInst(groupId, monthId);
          updateTotalAnalysis(groupId, monthId);
          updateMonthProperty(groupId, monthId, groupAnalysisData);
          updateGroupProperty(groupId)
        })

      document.querySelector(`.js-memdetail-${memId}`)
        .addEventListener('click', () => {
          location.href = `member_details.html?groupId=${groupId}&&monthId=${monthId}&&memId=${index}`
        })
    });
};

updateMem.addEventListener('click', () => {
  const newMember = newMemberInput.value
  
  addMember(newMember, undefined, undefined, undefined, undefined, groupId, monthId);

  updateMem.classList.remove('display');
  add.classList.remove('displayNone');
  
  newMemberInput.value = '';
  newMemberInput.classList.remove('display');

  addMemberDetails(newMember, groupId, monthId);

  saveAnalysisToStorage();
  saveMemDetailsToStorage();

  updateAnalysisData();
  updateMonthProperty(groupId, monthId, groupAnalysisData)
  updateGroupProperty(groupId);
});

document.querySelector('main').addEventListener('click', () => {
  const nav = document.querySelector('nav');
    const body = document.body;

    if(!nav.classList.contains('displayNone')){
      nav.classList.add('displayNone')
      body.style.paddingLeft = '8px'
    }
});

function displaySettings(active, inactive){
  document.querySelector(`.js-memSetting-${active}`).classList.add('displayFlex')

  inactive.forEach(settings => {
    document.querySelector(`.js-memSetting-${settings}`).classList.remove('displayFlex')
  })
};

document.querySelector('.js-calender')
  .addEventListener('click', () => {
    const date = document.querySelector('.js-date');

    date.showPicker()
  })