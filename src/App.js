import bg from './image/12.jpg';
import logo from './image/13.png';
import dhurrandar from './image/15.jpg';
import tuyama from './image/16.jpg';
import mardaani from './image/17.jpg';
import war from './image/18.jpg';
import bad from './image/19.jpg';
import coner from './image/coner.svg';

import './App.css';

function App() {
  return (
    <div className="App">
      <div className="bg"
        style={{
          backgroundImage: `url(${bg})`,
          width: '100%',
          height: '900px',
          backgroundSize: 'cover'
        }}
      > 
      <div className='navbar'>
      <div className='logo' 
       style={{
          backgroundImage: `url(${logo})`,
          width: '348px',
          height: '50px',
          backgroundSize: 'cover'
        }}>
          
        </div>
        <button className='button'>Sign In</button>
        </div>
        <div className='write'>Unlimited movies, TV <br></br> shows, and more</div>
       < div className='write2'>Starts at Rs 250. Cancel anytime.</div>
       < div className='write3'>Ready to watch? Enter your email to create or restart your membership.</div>
       <div className='input'>
        <div className='email'>
          <input type='emial' placeholder='Email address' className='emal'></input>
        </div>
        <div className='but'>
          <button className='butt'>Get Started </button>
        </div>
       </div>
       
      </div>
      <div className='second-div'>
        <div className='sec-head'>
          Trending Now
        </div>
        <div className='trend'>
         <div className='movie' 
       style={{
          backgroundImage: `url(${dhurrandar})`,
           width: '200px',
          height: '272px',
          backgroundSize: 'cover'
        }}>
          <div className='letter'> 1</div>
        </div>
          <div className='movie' 
       style={{
          backgroundImage: `url(${tuyama})`,
           width: '200px',
          height: '272px',
          backgroundSize: 'cover'
        }}>
          <div className='letter'> 2</div>
        </div>
         <div className='movie' 
       style={{
          backgroundImage: `url(${mardaani})`,
          width: '200px',
          height: '272px',
          backgroundSize: 'cover'
        }}>
          <div className='letter'>3</div>
        </div>
          <div className='movie' 
       style={{
          backgroundImage: `url(${war})`,
         width: '200px',
          height: '272px',
          backgroundSize: 'cover'
        }}>
          <div className='letter'>4</div>
        </div>
         <div className='movie' 
       style={{
          backgroundImage: `url(${bad})`,
        width: '200px',
          height: '272px',
          backgroundSize: 'cover'
        }}>
          <div className='letter'>5</div>
        </div>
        </div>
        <div className='sec-middle'>
        More Reasons to Join
        </div>
        <div className='reason'>
          <div className='reason1'>
            <h5>Enjoy on your TV</h5>
            <p>Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.</p>
            <div className='con' style={{
           
            }}>
             
            </div>
          </div>
           <div className='reason1'>  
            <h5>Download your shows to watch offline</h5>
            <p>Save your favorites easily and always have something to watch.</p>
            <div className='con1'>
         
            </div>
           </div>
            <div className='reason1'>
              <h5>Watch everywhere</h5>
              <p>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</p>
               <div className='con2'>
         
               </div>
            </div>
             <div className='reason1'>
              <h5>Create profiles for kids</h5>
              <p>Send kids on adventures with their favorite characters in a space made just for them — free with your membership.</p>
               <div className='con3'>
            
               </div>
             </div>
        </div>
          <div className='sec-bottom'>
       Frequently Asked Questions
        </div>
         <div className='colap'>
          <p>
  <a class="btf"data-bs-toggle="collapse" href="#collapseExample"  aria-expanded="false" aria-controls="collapseExample" >
   What is Netflix?
  </a>
  <span class='icon' data-bs-toggle="collapse" href="#collapseExample"  aria-expanded="false" aria-controls="collapseExample"> +</span>
</p>
<div class="collapse" id="collapseExample">
  <div class="card card-body">
   Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.

You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price. There's always something new to discover and new TV shows and movies are added every week!
  </div>
</div>
        </div>
          <div className='colap'>
          <p>
  <a class="btf"data-bs-toggle="collapse" href="#collapseExampl"  aria-expanded="false" aria-controls="collapseExampl" >
 How much does Netflix cost?
  </a>
  <span class='icon' data-bs-toggle="collapse" href="#collapseExampl"  aria-expanded="false" aria-controls="collapseExampl"> +</span>
</p>
<div class="collapse" id="collapseExampl">
  <div class="card card-body">
   Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from Rs 250 to Rs 1,100/month.
  </div>
</div>
        </div>
          <div className='colap'>
          <p>
  <a class="btf"data-bs-toggle="collapse" href="#collapseExamp"  aria-expanded="false" aria-controls="collapseExamp" >
 Where can I watch?
  </a>
  <span class='icon' data-bs-toggle="collapse" href="#collapseExamp"  aria-expanded="false" aria-controls="collapseExamp"> +</span>
</p>
<div class="collapse" id="collapseExamp">
  <div class="card card-body">
 Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.

You can also download your favorite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.
  </div>
</div>
        </div>
           <div className='colap'>
          <p>
  <a class="btf"data-bs-toggle="collapse" href="#collapseExam"  aria-expanded="false" aria-controls="collapseExam" >
   How do I cancel?
  </a>
  <span class='icon' data-bs-toggle="collapse" href="#collapseExam"  aria-expanded="false" aria-controls="collapseExam"> +</span>
</p>
<div class="collapse" id="collapseExam">
  <div class="card card-body">
  Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.
  </div>
</div>
        </div>
          <div className='colap'>
          <p>
  <a class="btf"data-bs-toggle="collapse" href="#collapseExa"  aria-expanded="false" aria-controls="collapseExa" >
   What can I watch on Netflix?
  </a>
  <span class='icon' data-bs-toggle="collapse" href="#collapseExa"  aria-expanded="false" aria-controls="collapseExa"> +</span>
</p>
<div class="collapse" id="collapseExa">
  <div class="card card-body">
  Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.
  </div>
</div>
        </div>
       < div className='write3'>Ready to watch? Enter your email to create or restart your membership.</div>
           <div className='input'>
        <div className='email'>
          <input type='emial' placeholder='Email address' className='emal' ></input>
        </div>
        <div className='but'>
          <button className='butt'>Get Started </button>
        </div>
       </div>
        
      </div>
      
    </div>
  );
}

export default App;