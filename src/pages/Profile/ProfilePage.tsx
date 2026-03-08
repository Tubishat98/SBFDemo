import HeaderNavBar from "../../components/HeaderNavBar";

const ProfilePage = () => {

    const userInfo = {
        name: "John Doe",
        email: ""
    }   

  return <HeaderNavBar title={userInfo.name} action="menu" />;
};

export default ProfilePage;
