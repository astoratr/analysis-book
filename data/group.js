import { deleteAnalysis } from "./analysis.js";
import { deleteMemDetails } from "./member.js";
import { deleteMonth, monthData } from "./month.js";
import { deleteInfo } from "./total_analysisCal.js";

export let groupData = JSON.parse(localStorage.getItem('groupData')) || [];

export function saveToStorage(){
  localStorage.setItem('groupData', JSON.stringify(groupData))
};

export function deleteGroup(){
  const delIndex = [];

  groupData = groupData.filter((groups, id) => {
    if(document.querySelector(`.js-checkbox-${id}`).checked){
      delIndex.unshift(id)
    };

    return (!document.querySelector(`.js-checkbox-${id}`).checked)
  });

  delIndex.forEach(del => {
    deleteMonth(del);
    deleteAnalysis(del);
    deleteInfo(del);
    deleteMemDetails(del)
  });

  saveToStorage();
};

export function updateGroupProperty(groupId){
  groupData.forEach((group, id) => {
    if(id === groupId){
      document.querySelector('h1')
        .textContent = group.name;
  
      document.title = group.name;
  
      group.client = monthData[groupId][(monthData[groupId].length - 1)].client;
    }
  });
  saveToStorage()
}