import React, {useState , useEffect} from 'react'
const baseAPI = "https://aadhargupta.in/api/"

function ProfileData() {
    const [data, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const profileData = async()=>{
    const response = await fetch(`${baseAPI + "profile"}`,{
        method : "GET",
        credentials : "include"        
    }).then(item=> item.json())
    
    // const json = await response.json();
    setUser(response.data);
    setLoading(false);
    
}

useEffect(()=>{
    profileData();
},[])



  return (
     <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>👤 User Profile</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        data && (
          <div>
            <h3>
              {data.fullName}
            </h3>
            <p>Email: {data.emailId}</p>
            
          </div>
        )
      )}
    </div>
  );
};
 
export default ProfileData