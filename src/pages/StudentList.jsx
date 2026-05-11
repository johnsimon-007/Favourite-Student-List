import StudentCard from "../components/StudentCard"
function StudentList() {

    const students = [
        {
            id: 1,
            name: "John",
            roll: 20,
        },
        {
            id: 2,
            name: "Jane",
            roll: 21
        },
        {
            id: 3,
            name: "Hopper",
            roll: 23
        },
        {
            id: 4,
            name: "veronica",
            roll: 22
        },
        {
            id: 5,
            name: "Irene",
            roll: 24
        }
    ]
    return (
        <div className="container">
            <h1 className="heading">Student List</h1>
            {
                students.map((student) => (
                    <StudentCard
                        key={student.id}
                        student={student}
                    />

                ))
            }
        </div>
    )
}

export default StudentList