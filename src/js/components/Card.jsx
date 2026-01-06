import React from "react";
import { useState } from "react"

export const [inputValue, setInputValue] = useState("buenas")

export const Card = () => {
    return (
        <div className="card mt-5">
            <div className="card-header">
                <h1 classNameName="card-title">Lista de deberes.</h1>
            </div>
            <div className="card-body d-flex justify-content-center">
                <div className="input-group mb-3 mt-2 w-50">
                    <input type="text" className="form-control" aria-label="Pendiente" aria-describedby="button-addon2" />
                    <button className="btn btn-outline-secondary" type="button" id="button-addon2">Agregar</button>
                </div>
            </div>
        </div>
    )
}