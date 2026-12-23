import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

function App(){
  const [students, setStudents] = useState([
    {
      name: "Bekele",
      id: "ugr/10000/17",
      email: "Beke@gmail.com",
      course: "Software Engineering",
      avatar: "B"
    },

    {
      name: "Mekonin",
      id: "ugr/100001/17",
      email: "Moka@gmail.com",
      course: "Computer science and Engineering",
      avatar: "M"
    },
    {
      name: "Chala",
      id: "ugr/100002/17",
      email: "chala2gmail.com",
      course: "Civil Engineering",
      avatar: "Ch"
    },
    {
      name: "Hana",
      id: "ugr/10003/17",
      email: "hana@example.com",
      course: "Computer Science",
      avatar: "HT"
    }
  ]);

  const [search, setSearch] = useState("");
  const filteredStud = students.filter((student) => 
  student.name.lowercase().includes(search.toLowerCase()) ||
  student.course.lowerCase().include(search.toLowerCase())
);
  return (
    <div>
      <Header />
      <main calssName="container">
        <SearchBar search={search} setSearch={setSearch} />
        <StudentList students={filteredStud} />
      </main>
    </div>
  );
}

export default App;