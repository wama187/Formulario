import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    contrasena: '',
  });

  const [errors, setErrors] = useState({});

  const validate = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'nombre':
        if (!value) {
          newErrors.nombre = 'El nombre es obligatorio.';
        } else {
          delete newErrors.nombre;
        }
        break;
      case 'correo':
        if (!value) {
          newErrors.correo = 'El correo es obligatorio.';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          newErrors.correo = 'El formato del correo no es válido.';
        } else {
          delete newErrors.correo;
        }
        break;
      case 'contrasena':
        if (!value) {
          newErrors.contrasena = 'La contraseña es obligatoria.';
        } else if (value.length < 8) {
          newErrors.contrasena = 'La contraseña debe tener al menos 8 caracteres.';
        } else {
          delete newErrors.contrasena;
        }
        break;
      default:
        break;
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    setErrors(validate(name, value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(formData).forEach(key => {
        const error = validate(key, formData[key]);
        if(Object.keys(error).length > 0) {
            Object.assign(newErrors, error);
        }
    })
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert('Por favor, corrige los errores antes de enviar.');
    } else {
      alert('Formulario enviado con éxito!');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow">
            <h2 className="text-center mb-4">Formulario de Registro</h2>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group mb-3">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text"
                  className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                />
                {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
              </div>
              <div className="form-group mb-3">
                <label htmlFor="correo">Correo Electrónico</label>
                <input
                  type="email"
                  className={`form-control ${errors.correo ? 'is-invalid' : ''}`}
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                />
                {errors.correo && <div className="invalid-feedback">{errors.correo}</div>}
              </div>
              <div className="form-group mb-3">
                <label htmlFor="contrasena">Contraseña</label>
                <input
                  type="password"
                  className={`form-control ${errors.contrasena ? 'is-invalid' : ''}`}
                  id="contrasena"
                  name="contrasena"
                  value={formData.contrasena}
                  onChange={handleChange}
                />
                {errors.contrasena && <div className="invalid-feedback">{errors.contrasena}</div>}
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Registrarse
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;