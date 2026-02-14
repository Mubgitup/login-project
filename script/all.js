function loginaccount(){
   const login=document.querySelector('.body-part');
   login.innerHTML=`
     <div class="login-menu">
         <button  onclick="canselLogin();"  class="cancel-icon">X</button>
     
     <div class="login-discription">login</div>
     <div class="email">
      <input class="email-input" type="email" placeholder="Email">
      <button class="email-icon-button">
        <img src="pic/gmail-icon.png" class="email-icon" >
      </button>
     </div>

      <div class="password">
      <input class="password-input" type="password"  placeholder="password">
      <button class="toggle">👁️</p>
     </div>

      <div class="check-password">
      <input class="checkbox" type="checkbox" >
      <p class="tell-user">I confirm my password corectly</p>
     </div>

      <button class="login-button">Login</button>
      <p class="aske-sinup">
        don't you have account ?
        <span class="signup" onclick="createAccount();"  >Sign up</span>
      </p>
      <p class="login-with">login with</p>

      <div class="login-option">
          <img src="pic/google.png">
          <img src="pic/instagram.jpg">
          <img src="pic/facebook-11.avif">
          <img src="pic/Telegram.jpg">
          <img src="pic/teweet.jpg">
        

      </div>
  
     </div>
   `

}
function canselLogin(){
   const x=document.querySelector('.body-part');
   x.innerHTML=` `;
}
function createAccount(){
  canselLogin();
  const login=document.querySelector('.body-part');
   login.innerHTML=`
           <div class="sinup-menu">
      <button  onclick="canselLogin();"  class="cancel-icon">X</button>
     
     <div class="rigister-discription">Register</div>
        <div class="email">
           <input class="Name-input" type="text" placeholder="Full Name">
        </div>
        <div class="email">
           <input class="date-input" type="date" >
            <select class="country" id="country" name="country">
              <option value="ethio">Country   :</option>
               <option value="ethio">Ethiopia</option>
               <option value="US">United States</option>
               <option value="CA">Canada</option>
               <option value="GB">United Kingdom</option>
               <option value="AU">Australia</option>
            </select>
        </div>

     <div class="email">
      <input class="email-input" type="email" placeholder="Email">
      <button class="email-icon-button">
        <img src="pic/gmail-icon.png" class="email-icon" >
      </button>
     </div>

      <div class="password">
      <input class="password-input" type="password"  placeholder="password">
      <button class="toggle">👁️</p>
     </div>
    <div class="password">
      <input class="password-input" type="password"  placeholder="Confirm">
      <button class="toggle">👁️</p>
     </div>

      <div class="check-password">
      <input class="checkbox" type="checkbox" >
      <p class="user-info">All required information completed.</p>
     </div>

      <button onclick="alertCreate(); loginaccount();" class="crate-account-button">Create account</button>
      <p class="login-with">sinup-with</p>

      <div class="login-option">
          <img src="pic/google.png">
          <img src="pic/instagram.jpg">
          <img src="pic/facebook-11.avif">
          <img src="pic/Telegram.jpg">
          <img src="pic/teweet.jpg">
      </div>
  
     </div>
   `;


}

function alertCreate(){
  alert(`Congratulations!” 🎉\nYour account has been created successfully`);
}