import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

function FavouriteStudents() {
     const { favourites, setFavourites } =
        useContext(StudentContext)

    function removeFavourite(id) {

        const updatedFavourites =
            favourites.filter(
                (student) => student.id !== id
            )

        setFavourites(updatedFavourites)

    }
    return (
        <div className="container">

            <h1 className="heading">Favourite Students</h1>

            {
                favourites.length === 0 ? (

                    <p>No favourite students added yet</p>) : 
                    (
                    favourites.map((student) => (
                        <div key={student.id} className="card" >
                            <h3>{student.name}</h3>
                            <p> Roll No: {student.roll} </p>
                            <button className="remove-btn"  onClick={() =>removeFavourite(student.id)}>
                                Remove
                            </button>
                        </div>
                    ))
                )
            }

        </div>

    )
}

export default FavouriteStudents