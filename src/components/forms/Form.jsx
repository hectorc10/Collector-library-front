import { useState } from "react";
import "./Form.css";

const Form = () => {
  const [type, setType] = useState("");

  return (
    <div className="container">

      
      <div className="menu">
        <h2>MENU</h2>

        <button onClick={() => setType("author")}>
          Crear Author
        </button>

        <button onClick={() => setType("book")}>
          Crear Book
        </button>
      </div>

     
      {type && (
        <div className="card">
          <h2>{type === "author" ? "Crear Author" : "Crear Book"}</h2>

          {type === "author" && (
            <>
              <div className="row">
                <input placeholder="First Name" />
                <input placeholder="Last Name" />
              </div>

              <input placeholder="Nationality" />
              <input placeholder="Birth Year" />
            </>
          )}

          {type === "book" && (
            <>
              <input placeholder="Title" />
              <input placeholder="ISBN" />
              <input placeholder="Author ID" />
            </>
          )}

          <button className="save">Guardar</button>
        </div>
      )}
    </div>
  );
};

export default Form;
