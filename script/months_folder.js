import { groupData } from "../data/group.js";
import { monthData } from "../data/month.js";

const url = new URL(location.href)
const groupId = Number(url.searchParams.get('groupId'))

document.querySelector('.exit')
  .addEventListener('click', () => {
    location.href = `month_selection.html?groupId=${groupId}`
  });

renderMonths();

function renderMonths() {
  let html = '';

  monthData[groupId].forEach((months, i) => {
    if (i <= monthData[groupId].length - 2) {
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
