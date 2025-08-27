export function burgerMenu() {
  const menu = document.createElement('div');
  const menuContent = document.createElement('div');
  const linksContent = document.createElement('div');
  const telContent = document.createElement('div');
  const serviceLink = document.createElement('a');
  const aboutCompanyLink = document.createElement('a');
  const addressLink = document.createElement('a');
  const telLink = document.createElement('a');
  const callBtn = document.createElement('button');


  menu.classList.add('menu')
  menuContent.classList.add('menu__content')
  serviceLink.classList.add('menu__link')
  aboutCompanyLink.classList.add('menu__link')
  addressLink.classList.add('menu__link')
  callBtn.classList.add('menu__btn')
  telLink.classList.add('menu__tel-link')
  telContent.classList.add('menu__tel-content')
  linksContent.classList.add('menu__links-content')


  linksContent.append(serviceLink, aboutCompanyLink, addressLink)
  telContent.append(telLink, callBtn)

  serviceLink.textContent = 'Услуги'
  aboutCompanyLink.textContent = 'О компании'
  addressLink.textContent = 'Адреса и телефоны'
  serviceLink.href = '#'
  aboutCompanyLink.href = '#'
  addressLink.href = '#'
  telLink.href = 'tel:+74954873115'
  telLink.textContent = '+7 495 487-31-15'
  callBtn.textContent = 'Перезвоните мне'
  
  


  menu.addEventListener('click', (e) => {
    if (e.target !== menuContent) {
      menuContent.style.transform = 'translateX(-300px)'
      setTimeout(() => {
        menu.remove()
      },500)
    }
  })


  menu.append(menuContent)
  menuContent.append(linksContent, telContent)
  document.querySelector('#root').append(menu)

}