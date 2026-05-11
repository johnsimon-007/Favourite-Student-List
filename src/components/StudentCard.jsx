import { useContext } from "react"
import { StudentContext } from "../context/StudentContext"

function StudentCard({ student }) {

    const { favourites, setFavourites } =
        useContext(StudentContext)

    function addFavourite() {

        const alreadyExists = favourites.find(
            (fav) => fav.id === student.id
        )

        if (!alreadyExists) {
            setFavourites([...favourites, student])
        }

        alert(`${student.name} added to favourites!`)

    }

    return (

        <div className="card">

            <h3>{student.name}</h3>

            <p>Roll No: {student.roll}</p>

            <button onClick={addFavourite}>
                Add to Favourite
            </button>

        </div>

    )
}

export default StudentCard