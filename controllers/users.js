const User=require('../models/user');

module.exports.renderSignupForm=(req,res)=>{
  res.render('users/signup.ejs');
};

module.exports.signUp= async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = new User({ username, email }); 

    const registeredUser = await User.register(newUser, password); 
    console.log(registeredUser);
   req.login(registeredUser, (err) => {
  if (err) {
    return next(err);
  }
  req.flash('success', 'Welcome to Wanderlust');
  const redirectUrl = req.session.redirectUrl || '/listings';
  delete req.session.redirectUrl; // clean it up
  res.redirect(redirectUrl);
});


    
  } catch (e) {
    req.flash('error', e.message);
    res.redirect('/signup');
  }
};

module.exports.loginForm=(req,res)=>{
    res.render('users/login.ejs');
};

module.exports.login=async(req,res)=>{

    req.flash('success','Welcome back to Wanderlust! You are logged in!');
    let redirectUrl=res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);

};

module.exports.logout=(req,res,next)=>{
  req.logout((err)=>{
    if(err){
      return next(err);
    }
    req.flash('success','you are logged out');
    res.redirect('/listings');
  });
};