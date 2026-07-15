const users = [
  {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    password: "123",
  },
  {
    name: "Priya Singh",
    email: "priya@gmail.com",
    password: "123",
  },
  {
    name: "Arjun Kumar",
    email: "arjun@gmail.com",
    password: "123",
  },
  {
    name: "Neha Verma",
    email: "neha@gmail.com",
    password: "123",
  },
  {
    name: "Amit Patel",
    email: "amit@gmail.com",
    password: "123",
  },
];

export const SetLocalStorage = ()=>{
    localStorage.setItem("user",JSON.stringify(users));
    
}
SetLocalStorage();

export const GetLocalUser = ()=>{

    const User = JSON.parse(localStorage.getItem("user"));

    return User;

}
    
