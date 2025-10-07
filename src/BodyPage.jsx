import React from 'react';

const BodyPage = ()=>{
  return(
    <>

    <div className='row parentBuild'>
      <div className='col-12 col-md-12 col-lg-5 order-2 order-md-1'>
        <img src="/src/assets/builderBase.webp" alt="" className='builderBase'/>
      </div>
      <div className='col-12 col-md-6 col-lg-6 build-base-content g-3 order-1 order-md-2'>
        <h1>LEAD YOUR CLAN TO VICTORY!</h1>
        <hp>Answer the call of the mustache! Join the international fray that is Clash of Clans and the Clash® universe. Customize your village, build an army and crush your opponents. Like using friendship to strike fear into your enemies? Join a Clan, or establish a Clashing legacy by creating your own. The choice is yours in this millions-strong community of Barbarians. Download for free and Clash on, Chief!</hp>
        <div className='downloadGame'>
          <img src="/src/assets/appStore.webp" alt="" height={50} width={150}/>
          <img src="/src/assets/googlePlay.webp" alt="" height={50} width={150}/>
          <img src="/src/assets/amazone.webp" alt="" height={50} width={150}/>
        </div>
      </div>
    </div>

    <div className='row g-0'>
      <div className="col-12 col-md-12 col-lg-12 text-center pb-5">
        <h1>Clash® News</h1>
      </div>
      <div className="col-12 col-md-12 col-lg-12">
        <div className='row gx-0 clashNews-parent'>
          <div className="col-11 col-md-5 col-lg-5 clashNews">
            <img src="/src/assets/Dragons Badges.png" alt="" />
            <h5>Clash of Clans</h5>
            <h4>Clash-O-Ween Chaos From Above!</h4>
          </div>
          <div className="col-11 col-md-5 col-lg-5 clashNews">
          <img src="/src/assets/fire Dragon.png" alt="" />
            <h5>Clash of Clans</h5>
            <h4>Mini Spotlight Event: Super Dragon!</h4>
          </div>
          <div className='col-sm-12 col-md-12 col-lg-12 m-4 d-flex justify-content-center'>
            <button className='btn btn-primary text-center'>Clash of Clans News</button>
          </div>
        </div>
      </div>
    </div>

  <div className="row g-0 p-5 socialMedia">
      <div className="col-sm-12 col-md-6 col-lg-6 content-section">
    <h1>SEE THE LATEST</h1>
    <p className="description">
      To stay on top of your game, keep an eye on the in-game News section. Follow us on social media for
      the latest chatter and sneak peeks on what the team is working on. Don’t be a stranger and join the
      conversation.
    </p>
    <h6>FOLLOW CLASH OF CLANS ON</h6>
    <div className="social-icons">
      <img src="https://supercell.com/images/c102f30d03300e410a6b73bf164bbb6e/some_reddit.dbd15d85.webp" alt="reddit" />
      <img src="https://supercell.com/images/1cbcfdb137b3f803f6ff7ec23b897f52/some_youtube.6b5d0c55.webp" alt="youtube" />
      <img src="https://supercell.com/images/37120b1db33f8157bfb4fefb42d7c583/some_instagram.2eaa320b.webp" alt="instagram" />
      <img src="https://supercell.com/images/e1adc66c0d13d05e51abe148363ee874/some_twitter.c380be0d.webp" alt="twitter" />
      <img src="https://supercell.com/images/b3c10f63b76833f2e0972ddda464e89b/some-discord.webp" alt="discord" />
    </div>
      </div>

     <div className="col-sm-12 col-md-6 col-lg-6 image-section">
      <img
      src="/src/assets/clan war league.webp"
      alt="Clan War League"
      className="img-fluid phone-image"
        />
      </div>
    </div>

<div className='row youtube'>
  <div className='col-12 col-md-6 col-lg-6 text-center'>
    <img
      src="https://supercell.com/images/ac260dd62745b1907ee9af90aa715c5f/maxresdefault__17_.webp"
      alt="Clash of Clans video thumbnail"
      className="img-fluid"
    />
    <img className='playVideo' src="https://supercell.com/_next/static/media/playvideo.833b964f.webp" alt="" />
  </div>
  <div className='col-12 col-md-6 col-lg-6 text-center'>
    <img
      src="https://supercell.com/images/67ef84ede1652fff54ae1972147eae78/games_clashofclans_video_goblinwizard_thumbnail.5d105814.webp"
      alt="Goblin Wizard video thumbnail"
      className="img-fluid"
    />
    <img className='playVideo' src="https://supercell.com/_next/static/media/playvideo.833b964f.webp" alt="" />
  </div>
</div>

    </>
  )
}

export default BodyPage;