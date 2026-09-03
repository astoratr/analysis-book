import { groupData, saveToStorage, deleteGroup } from "../data/group.js";
import { groupAnalysisData, saveAnalysisToStorage } from "../data/analysis.js";
import { monthData, saveMonthToStorage } from "../data/month.js";
import { saveTotalToStorage, totalInfo } from "../data/total_analysisCal.js";
import { memDetails, saveMemDetailsToStorage } from "../data/member.js";

let total = 0;
for(let key in localStorage){
  if(localStorage.hasOwnProperty(key)){
    total += (localStorage[key].length + key.length) * 2
  }
}
console.log(`Used:  ${(total / 1024 /1024).toFixed(2)} Mb`);


const add = document.querySelector('.js-add-group');
const select = document.querySelector('.js-select-group');
const unselect = document.querySelector('.js-unselect');
const deleteBtn = document.querySelector('.js-delete');

renderGroups();

function renderGroups() {
  let html = '';

  groupData.forEach((groups, id) => {
    const {name, client} = groups;
    html += `
      <div class="groups">
        <input type="checkbox" class="group_check checkbox js-checkbox-${id}" hidden>

        <h2 class="js-group-name group-${id}" data-group-id="${id}" contenteditable="">${name}</h2>

        <h3>Clients: ${client}</h3>
        <div class="save-group js-save-${id}" data-save-id="${id}">Save</div>

        <a href="month_selection.html?groupId=${id}">
          <button class="js-start-analysis"> Start Analizing</button>
        </a>
        
      </div>
    `;

  });

  document.querySelector('.container')
    .innerHTML = html;

  selectionAction();
};

function selectionAction(){
  const checkbox = document.querySelectorAll('.checkbox');

  select.addEventListener('click', () => {
    checkbox.forEach((check) => {
      if(!check.classList.contains('display')){
        check.classList.add('display')
      }
    });

    document.querySelectorAll('.vis')
      .forEach((btn) => {
        btn.classList.add('display')
      });

    select.classList.add('displayNone')
  });

  unselect.addEventListener('click', () => {
    checkbox.forEach((check) => {
      check.classList.remove('display')
    });

    document.querySelectorAll('.vis')
      .forEach((btn) => {
        btn.classList.remove('display')
      });

    select.classList.remove('displayNone')
  });

  deleteBtn.addEventListener('click', () => {
    checkbox.forEach((check) => {
      check.classList.remove('display')
    });

    deleteGroup();

    document.querySelectorAll('.vis')
    .forEach((btn) => {
      btn.classList.remove('display')
    });

    select.classList.remove('displayNone')
    
    renderGroups();
  })
};

add.addEventListener('click', () => {
  const addInput = document.querySelector('.js-add-input');

  if(addInput.classList.contains('create')){
    addInput.classList.remove('create')
    add.textContent = 'Add Group'
  }else{
    addInput.classList.add('create');
    addInput.click();
    add.textContent = 'Remove'
  }
});

document.querySelector('.js-create-group')
  .addEventListener('click', () => {
    const newGroup = document.querySelector('.js-new-groupName');

    const name = newGroup.value;
    
    if(name){
      groupAnalysisData.push([]);
      monthData.push([]);
      memDetails.push([])
      totalInfo.push([]);

      groupData.push({
        name,
        client: 0,
      });
    }

    newGroup.value = '';

    saveToStorage();
    saveAnalysisToStorage();
    saveMonthToStorage();
    saveTotalToStorage();
    saveMemDetailsToStorage();

    renderGroups();
    add.click();
  });

document.querySelectorAll('.js-group-name')
  .forEach(groupName => {
    groupName.addEventListener('click', () => {
      const {groupId} = groupName.dataset;
      let active;
      let inactive = [];

      document.querySelectorAll('.save-group')
        .forEach(save => {
          const {saveId} = save.dataset;
          if(groupId === saveId){
            active = saveId;
          }else{
            inactive.push(saveId)
          }
        });
      
      displaySettings(active, inactive);
    })
  });

document.querySelectorAll('.save-group')
  .forEach(save => {
    save.addEventListener('click', () => {
      const {saveId} = save.dataset;
      const groupName = document.querySelector(`.group-${saveId}`);

      groupData.forEach((groups, id) => {
        if(id === Number(saveId)){
          groups.name = groupName.textContent;
          groupName.textContent = groups.name;
        }
      });

      saveToStorage();

      save.classList.remove('display')
    })
  });

  function displaySettings(active, inactive){
    document.querySelector(`.js-save-${active}`).classList.add('display')
  
    inactive.forEach(settings => {
      document.querySelector(`.js-save-${settings}`).classList.remove('display')
    })
  };