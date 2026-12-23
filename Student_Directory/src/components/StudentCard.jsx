function StudentCard({student}){
    return(
        <div className="student-card">
            <div className="avatar">{student.avatar}</div>
            <h2>{student.name}</h2>
            <p>Student ID: {student.id}</p>
            <p>Email: {student.id}</p>
        </div>
    );
}
export default StudentCard