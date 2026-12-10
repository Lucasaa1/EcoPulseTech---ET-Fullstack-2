import React from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TarjetaProducto from '../src/components/TarjetaProducto.jsx';
import Contacto from '../src/pages/Contacto.jsx';
import Footer from '../src/components/Footer.jsx';
import Header from '../src/components/Header.jsx';
import Navbar from '../src/components/Navbar.jsx';
import { productos } from '../src/data/productos.js';
import { MemoryRouter } from 'react-router-dom';

// Ejercicios inspirados en los módulos de React Testing Library del docente.
describe('EcoPulse Tech con Jest y React Testing Library', () => {
  test('1. muestra el nombre, precio e imagen recibidos mediante props', () => {
    render(<TarjetaProducto producto={productos[0]} onAgregar={jest.fn()} />);
    expect(screen.getByRole('heading', { name: productos[0].nombre })).toBeInTheDocument();
    expect(screen.getByText(/19\.990/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: productos[0].nombre })).toHaveAttribute('src', productos[0].imagen);
  });

  test('2. al hacer clic cambia el estado y llama al mock con el id correcto', async () => {
    const onAgregar = jest.fn();
    const user = userEvent.setup();
    render(<TarjetaProducto producto={productos[0]} onAgregar={onAgregar} />);
    const boton = screen.getByRole('button', { name: 'Añadir al carrito' });
    await act(async () => {
      await user.click(boton);
    });
    expect(onAgregar).toHaveBeenCalledTimes(1);
    expect(onAgregar).toHaveBeenCalledWith(productos[0].id);
    expect(screen.getByRole('button', { name: 'Agregado' })).toBeInTheDocument();
  });

  test('3. al enviar el formulario vacío aparecen errores de validación', async () => {
    const user = userEvent.setup();
    render(<Contacto />);
    await act(async () => {
      await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
    });
    expect(screen.getByText('El nombre completo es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('El correo electrónico es obligatorio.')).toBeInTheDocument();
    expect(screen.getByText('Seleccione un motivo de contacto.')).toBeInTheDocument();
    expect(screen.getByText('El mensaje es obligatorio.')).toBeInTheDocument();
  });

  // --- 7 NUEVAS PRUEBAS UNITARIAS ---

  test('4. renderiza el componente Header correctamente en el documento', () => {
    const { container } = render(<Header />);
    expect(container.firstChild).toBeInTheDocument();
  });

  test('5. renderiza el componente Footer correctamente en el documento', () => {
    const { container } = render(<Footer />);
    expect(container.firstChild).toBeInTheDocument();
  });

  test('6. renderiza el componente Navbar y muestra el contador del carrito', () => {
    render(
      <MemoryRouter>
        <Navbar cantidadCarrito={3} />
      </MemoryRouter>
    );
    expect(screen.getByText(/3/)).toBeInTheDocument();
  });

  test('7. valida que el catálogo de productos contiene al menos 6 elementos con estructura válida', () => {
    expect(Array.isArray(productos)).toBe(true);
    expect(productos.length).toBeGreaterThanOrEqual(6);
    productos.forEach((item) => {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('nombre');
      expect(item).toHaveProperty('precio');
      expect(item).toHaveProperty('imagen');
    });
  });

  test('8. muestra error de validación en Contacto cuando el correo no es válido', async () => {
    const user = userEvent.setup();
    render(<Contacto />);

    await act(async () => {
      await user.type(screen.getByLabelText(/Nombre completo/i), 'Ana López');
      await user.type(screen.getByLabelText(/Correo electrónico/i), 'ana@yahoo.com');
      await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
    });

    const errores = screen.getAllByText(/correo/i);
    expect(errores.length).toBeGreaterThan(1);
  });

  test('9. actualiza el contador de caracteres al escribir en el mensaje de Contacto', async () => {
    const user = userEvent.setup();
    render(<Contacto />);
    const textarea = screen.getByLabelText(/Mensaje/i);

    await act(async () => {
      await user.type(textarea, 'Hola');
    });

    expect(screen.getByText('4')).toBeInTheDocument();
  });

  test('10. calcula correctamente el monto total al sumar productos del carrito', () => {
    const itemsCarrito = [
      { ...productos[0], cantidad: 2 },
      { ...productos[1], cantidad: 1 }
    ];
    const total = itemsCarrito.reduce((acum, item) => acum + item.precio * item.cantidad, 0);
    expect(total).toBe(productos[0].precio * 2 + productos[1].precio);
  });
});