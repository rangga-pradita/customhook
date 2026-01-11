import { useState } from "react";

const useValue = (initialValue) => {
  const [value, setValue]= useState(initialValue);
  return [value, setValue];
};

function AuthButton(){
  const [isLogin, setIsLogin] = useValue(false);

  return(
    <div>
      <h3>Auth Button</h3>
      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Logout" : "Login"}
      </button>
    </div>
  );
}

function ToggleStatus(){
  const [active, setActive] = useValue(false);

  return(
    <div>
      <h3>Status</h3>
      <button onClick={() => setActive(!active)}>
        {active ? "Active" : "Inactive"}
      </button>
    </div>
  );
}

function App(){
  return(
    <div>
    <h1>Custom Hook</h1>
    <AuthButton/>
    <ToggleStatus/>
    </div>
  )
}

export default App;
