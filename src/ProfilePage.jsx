import { useParams } from "react-router"

function ProfilePage() {
const {id}=useParams()


  return <>
  <h2>Детали пользователя с id {id}</h2>
  </>

}

export default ProfilePage