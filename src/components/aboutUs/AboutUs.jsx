import './../aboutUs/about-us.scss'
import aboutImg from './../../img/about-us/about-us.png'

const AboutUs = () => {
  return (
    <section className="about-us">
      <div className="container">
        <h2 className="about-us__title">УРАЛИНВЕСТ Грузоперевозки</h2>
        <p className="about-us__descr">
          Перевозим все виды грузов с&nbsp;2022&nbsp;года.

        </p>
        <p className="about-us__descr">
          Высокий профессионализм и&nbsp;деловые качества наших сотрудников&nbsp;&mdash; главная ценность нашей компании.
        </p>
        <p className="about-us__descr">
          УРАЛИНВЕСТ Грузоперевозки всегда выполняет взятые на&nbsp;себя обязательства: грузы доставляются своевременно, в&nbsp;целости и&nbsp;сохранности, а&nbsp;компетентные и&nbsp;приятные менеджеры всегда на&nbsp;связи.
        </p>
        <p className="about-us__descr">
          УРАЛИНВЕСТ Грузоперевозки&nbsp;&mdash; транспортная компания, с&nbsp;которой не&nbsp;придется нервничать.
          Перевозите грузы с&nbsp;нашей компанией!
        </p>
      </div>
      <div className="about-us__bottom-content">
        <img className='about-us__img' src={aboutImg} alt="Грузовики" />
        <div className="container">
          <ul className="about-us__list">
            <li className="about-us__item">
              <span className='about-us__item-number'>21</span>
              <span className='about-us__item-text'>транспортных средств в собственности</span>
            </li>
            <li className="about-us__item">
              <span className='about-us__item-number'>33,4</span>
              <span className='about-us__item-text'>тыс. тонн перевезли за 2023 год</span>
            </li>
            <li className="about-us__item">
              <span className='about-us__item-number'>217</span>
              <span className='about-us__item-text'>довольных клиентов</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
export default AboutUs;