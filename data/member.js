export let memDetails = JSON.parse(localStorage.getItem('memDetails')) || [];

export function saveMemDetailsToStorage(){
  localStorage.setItem('memDetails', JSON.stringify(memDetails))
}

export function deleteMemDetails(delIndex){
  memDetails = memDetails.filter((details, i) => i !== delIndex);

  saveMemDetailsToStorage();
};

export function deleteDetails(groupId,monthId, delId){
  memDetails[groupId][monthId] = memDetails[groupId][monthId].filter((details, i) => i !== delId );

  saveMemDetailsToStorage();
}

export function addMemberDetails(newMember, groupId, monthId){
  if(newMember){
    memDetails[groupId][monthId].push(
      {
        name: newMember,
        details: {
          phoneNo: '',
          gender: '',
          address: '',
          email: '',
        },
        guardian: {
          guard_na: '',
          guard_ph: '',
          guard_gd: '',
          guard_add: '',
          guard_em: ''
        },
        analysis: {
          join: '',
          loans: '',
          savings: '',
        }
      }
    );
  };
}

export function updatePersonalInfo(details){
  const memNumber = document.querySelector('.js-mem-number').textContent;
  const memGender = document.querySelector('.js-mem-gender').textContent;
  const memAddress = document.querySelector('.js-mem-address').textContent;
  const memMail = document.querySelector('.js-mem-mail').textContent;

  details.phoneNo = memNumber;
  details.gender = memGender;
  details.address = memAddress;
  details.email = memMail;
};

export function updateGuardInfo(guardian){
  const guardName = document.querySelector('.js-guard-name').textContent;
  const guardPhone = document.querySelector('.js-guard-ph').textContent;
  const guardGender = document.querySelector('.js-guard-gd').textContent;
  const guardAddress = document.querySelector('.js-guard-add').textContent;
  const guardMail = document.querySelector('.js-guard-em').textContent;

  guardian.guard_na = guardName;
  guardian.guard_ph = guardPhone;
  guardian.guard_gd = guardGender;
  guardian.guard_add = guardAddress;
  guardian.guard_em = guardMail;
}