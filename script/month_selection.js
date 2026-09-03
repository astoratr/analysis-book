import { addMember, groupAnalysisData, saveAnalysisToStorage } from "../data/analysis.js";
import { groupData } from "../data/group.js";
import { memDetails, saveMemDetailsToStorage } from "../data/member.js";
import { monthData, saveMonthToStorage } from "../data/month.js";
import { saveTotalToStorage, totalInfo } from "../data/total_analysisCal.js";

const url = new URL(location.href);
const groupId = Number(url.searchParams.get('groupId'));

renderMonths();

function renderMonths() {
  let html = '';

  monthData[groupId].forEach((months, i) => {
    if (i === monthData[groupId].length - 1) {
      const { name, client, disbusments, repayments, savings, id } = months;

      html += `
      <div class="groups">
        <h2>${name}</h2>
        <h3>Clients: ${client}</h3>
        <h3>Disbusment: ${disbusments}</h3>
        <h3>Repayment: ${repayments}</h3>
        <h3>Savings: ${savings}</h3>

        <a href="group_analysis.html?groupId=${groupId}&&monthId=${id}">
          <button class="js-start-analysis"> Month Analysis</button>
        </a>
      </div>
    `;
    }
  });

  groupData.forEach((group, index) => {
    if (index === groupId) {
      document.querySelector('h2')
        .textContent = group.name;
    }
  })

  document.querySelector('.container')
    .innerHTML = html;
};

const add = document.querySelector('.js-add-group');

add.addEventListener('click', () => {
  const addInput = document.querySelector('.js-add-input');

  if (addInput.classList.contains('create')) {
    addInput.classList.remove('create')
    add.textContent = 'Add Month'
  } else {
    addInput.classList.add('create');
    add.textContent = 'Remove'
  }
  /* document.querySelector('.js-new-monthName').autofocus = 'autofocus'
  console.log(document.querySelector('.js-new-monthName').autofocus) */
});

document.querySelector('.folderBtn')
  .addEventListener('click', () => {
    const error = document.querySelector('.error')
    if (monthData[groupId].length > 1) {
      location.href = `months_folder.html?groupId=${groupId}`
    } else {
      error.textContent = 'No previous month yet!'
      setTimeout(() => {
        error.textContent = ''
      }, 1500);
    }
  })

document.querySelector('.js-create-month')
  .addEventListener('click', () => {
    const date = new Date();
    const year = date.getFullYear();
    const newMonth = document.querySelector('.js-new-monthName');

    const name = `${newMonth.value} ${year}`;

    if (newMonth.value) {
      groupAnalysisData[groupId].push([]);
      memDetails[groupId].push([]);

      if (groupAnalysisData[groupId].length >= 2) {

        groupAnalysisData[groupId][groupAnalysisData[groupId].length - 2].forEach(data => {

          const { name, loanBal, savBal, serviceCharge, actRepay } = data;

          addMember(name, serviceCharge, actRepay, loanBal, savBal, groupId, (groupAnalysisData[groupId].length - 1))
        });

        memDetails[groupId][memDetails[groupId].length - 2].forEach(mem => {
          memDetails[groupId][memDetails[groupId].length - 1].push(mem)
        })


      };


      totalInfo[groupId].push({
        disbusments: 0,
        repayments: 0,
        savings: 0,
        days: {
          1: {
            saving: 0,
            installment: 0
          },
          2: {
            saving: 0,
            installment: 0
          },
          3: {
            saving: 0,
            installment: 0
          },
          4: {
            saving: 0,
            installment: 0
          },
          5: {
            saving: 0,
            installment: 0
          },
          6: {
            saving: 0,
            installment: 0
          },
          7: {
            saving: 0,
            installment: 0
          },
          8: {
            saving: 0,
            installment: 0
          },
          9: {
            saving: 0,
            installment: 0
          },
          10: {
            saving: 0,
            installment: 0
          },
          11: {
            saving: 0,
            installment: 0
          },
          12: {
            saving: 0,
            installment: 0
          },
          13: {
            saving: 0,
            installment: 0
          },
          14: {
            saving: 0,
            installment: 0
          },
          15: {
            saving: 0,
            installment: 0
          },
          16: {
            saving: 0,
            installment: 0
          },
          17: {
            saving: 0,
            installment: 0
          },
          18: {
            saving: 0,
            installment: 0
          },
          19: {
            saving: 0,
            installment: 0
          },
          20: {
            saving: 0,
            installment: 0
          },
          21: {
            saving: 0,
            installment: 0
          },
          22: {
            saving: 0,
            installment: 0
          },
          23: {
            saving: 0,
            installment: 0
          },
          24: {
            saving: 0,
            installment: 0
          },
          25: {
            saving: 0,
            installment: 0
          },
          26: {
            saving: 0,
            installment: 0
          },
          27: {
            saving: 0,
            installment: 0
          },
          28: {
            saving: 0,
            installment: 0
          },
          29: {
            saving: 0,
            installment: 0
          },
          30: {
            saving: 0,
            installment: 0
          },
          31: {
            saving: 0,
            installment: 0
          },
        },
      });

      monthData[groupId].push({
        name,
        client: 0,
        disbusments: 0,
        repayments: 0,
        savings: 0,
        id: groupAnalysisData[groupId].length - 1
      });
    };


    newMonth.value = '';

    saveAnalysisToStorage();
    saveMonthToStorage();
    saveTotalToStorage();
    saveMemDetailsToStorage();

    renderMonths();
    add.click();
  });