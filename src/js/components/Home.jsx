import React from "react";
import { useState } from "react"
//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";




const Home = () => {
	const [tareas, setTareas] = useState([])
	const [tarea, setTarea] = useState("")

	const handlerChange = (e) => {
		setTarea(e.target.value);		

	}

	const handlerClick = (e) => {
		if (tarea.trim() == "") {
			alert("Ingresa una tarea")
			return
		}
		setTareas([...tareas, tarea])
		setTarea("")

	}

	const handlerEnter = (e) => {
		if (e.key === "Enter") {
			if (tarea.trim() == "") {
				alert("Ingresa una tarea")
				return
			}
			setTareas([...tareas, tarea])
			setTarea("")
		}

	}

	const handlerDelete = (index) => {

		const tareasFinales = tareas.filter((tarea, i) => i !== index)
		setTareas(tareasFinales)
	}
		

	

	return (
		<div className="container text-center">
			<div className="card m-auto mt-5 w-75">
				<div className="card-header">
					<h1 className="card-title">Lista de tareas.</h1>

				</div>
				<div className="card-body d-flex justify-content-center">
					<div className="input-group mb-3 mt-2 w-75">
						<input type="text"
							className="form-control"
							value={tarea}
							onChange={handlerChange}
							onKeyUp={handlerEnter}
							aria-label="Pendiente"
							aria-describedby="button-addon2" />
						<button
							className="btn btn-outline-secondary"
							type="button"
							id="button-addon2"
							onClick={handlerClick}
						>Agregar
						</button>
					</div>

				</div>

				<div className="card-footer">
					<p className="card-text">{
						tareas.length === 0 ?
							"No hay tareas pendientes."
							: tareas.length === 1 ?
								tareas.length + " tarea pendiente."
								: tareas.length + " tareas pendientes."
					}
					</p>
				</div>
				<ul className="list-group list-group-flush">
					{tareas.map((tarea, index) => {
						return (
							<li key={index} className="list-group-item lista card-text justify-content-between d-flex">
								<h4 className="tarea card-text">{tarea}</h4>
								<p className="eliminar" onClick={() => handlerDelete(index)}><i className="fa-solid fa-trash-can"></i></p>
							</li>
						)
					})}
				</ul>
			</div>
		</div>
	);
};
export default Home;