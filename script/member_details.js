import { groupData } from "../data/group.js";
import { groupAnalysisData} from "../data/analysis.js";
import { memDetails, saveMemDetailsToStorage, updateGuardInfo, updatePersonalInfo } from "../data/member.js";
import { monthData } from "../data/month.js";

const url = new URL(location.href);
const groupId = Number(url.searchParams.get('groupId'));
const monthId = Number(url.searchParams.get('monthId'))
const memberId = Number(url.searchParams.get('memId'))


const {name, details, guardian, analysis} = memDetails[groupId][monthId][memberId];

renderDetails();

function renderDetails(){
  const groupName = (groupData[groupId].name).toUpperCase();
  const monthName = monthData[groupId][monthId].name;

  const {phoneNo, gender, address, email} = details;
  const {guard_na, guard_ph, guard_gd, guard_add, guard_em} = guardian;
  const {join, loans, savings} = analysis;

  document.title = `${name} - Details`;

  const html = `
    <h1>${groupName}</h1>
    <h1 class="monthName">${monthName}</h1>
    <h2>(Member Details)</h2>

    <div class="personalInfo-container">
      <h3>Personal Information</h3>
      <p>Name: <span>${name
      }</span> </p>
      <p>
        <a href="tel:+234${phoneNo}"> Phone Number:</a> <span contenteditable="" class="js-mem-number">${phoneNo || '......'}</sapn> 
      </p>
      <p>
        Gender: 
        <span contenteditable="" class="js-mem-gender">${gender || '......'}</span> 
      </p>
      <p>
        Address: 
        <span contenteditable="" class="js-mem-address">${address || '......'}</span> 
      </p>
      <p>
        <a href="mailto:${email}">E-mail:</a>
        <span contenteditable="" class="js-mem-mail">${email || '......'}</span
      </p>

    </div>

    <div class="personalInfo-container">
      <h3>Guardian Information</h3>
      <p>
        Name: 
        <span contenteditable="" class="js-guard-name">${guard_na || '......'}</span> 
      </p>
      <p>
        <a href="tel:+234${guard_ph}"> Phone Number:</a> 
        <span contenteditable="" class="js-guard-ph">${guard_ph || '......'}</sapn> 
      </p>
      <p>
        Gender: 
        <span contenteditable="" class="js-guard-gd">${guard_gd || '......'}</span> 
      </p>
      <p>
        Address: 
        <span contenteditable="" class="js-guard-add">${guard_add || '......'}</span> 
      </p>
      <p>
        <a href="mailto:${guard_em}">E-mail:</a>
        <span contenteditable="" class="js-guard-em">${guard_em || '......'}</span
      </p>
    </div>

    <div class="personalInfo-container">
      <h3>Analysis Information</h3>
      <p>Join Date: ${join}</p>
      <p>Loans: ${loans}</p>
      <p>Savings: ${savings}</p>
    </div>
  `;

  document.querySelector('main')
    .innerHTML = html;
};

const saveMember = document.querySelector('.js-save-member');

saveMember.addEventListener('click', () => {
  saveMember.textContent = 'Saving...'
  setTimeout(() => {
    saveMember.textContent = 'Saved'
  }, 1300);
  setTimeout(() => {
    saveMember.textContent = 'Save Info.'
  }, 2300);

  updatePersonalInfo(details);
  updateGuardInfo(guardian);

  saveMemDetailsToStorage();
});

document.querySelector('.js-return-previous')
  .addEventListener('click', () => {
    location.href = `group_analysis.html?groupId=${groupId}&&monthId=${monthId}`
  });

let loans = 0;
let savings;

let memberChecked = [];

for(let i = 0; i < monthData[groupId].length; i++){
  const {name} = groupAnalysisData[groupId][monthId][memberId];

  groupAnalysisData[groupId][i].forEach(data => {
    if(data.name === name){
      loans += data.amount
      savings = data.savBal
    }
  })


  groupAnalysisData[groupId][i].forEach(data => {
    if(i === 0){
      if(data.name === name){
        memDetails[groupId][monthId][memberId].analysis.join = data.date
      }
    }

    
    if(memDetails[groupId][monthId][memberId].analysis.join === ''){
      if(data.name === name){
        memDetails[groupId][monthId][memberId].analysis.join= data.date;
      }
    }
  });
};

memDetails[groupId][monthId][memberId].analysis.loans = loans;
memDetails[groupId][monthId][memberId].analysis.savings = savings;

renderDetails()