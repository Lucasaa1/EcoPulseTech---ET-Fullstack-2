import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import TarjetaProducto from '../src/components/TarjetaProducto.jsx';
import ListaProductos from '../src/components/ListaProductos.jsx';
import Carrito from '../src/pages/Carrito.jsx';
import Contacto from '../src/pages/Contacto.jsx';
import { productos } from '../src/data/productos.js';

describe('EcoPulse Tech — componentes React', () => {
  let host, root;
  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    host = document.createElement('div');
    document.body.appendChild(host);
    root = createRoot(host);
  });
  afterEach(() => {
    act(() => root.unmount());
    host.remove();
  });

  const renderizar = elemento => act(() => root.render(elemento));
  const click = elemento => act(() => elemento.dispatchEvent(new MouseEvent('click', { bubbles: true })));

  it('05. renderiza los datos que recibe una tarjeta mediante props', () => {
    renderizar(<TarjetaProducto producto={productos[0]} onAgregar={() => {}} />);
    expect(host.querySelector('h3').textContent).toBe(productos[0].nombre);
    expect(host.querySelector('.precio').textContent).toContain('19.990');
    expect(host.querySelector('img').getAttribute('src')).toBe(productos[0].imagen);
  });

  it('06. muestra todos los productos recibidos en la lista', () => {
    renderizar(<ListaProductos productos={productos} onAgregar={() => {}} />);
    expect(host.querySelectorAll('.tarjeta-producto').length).toBe(6);
  });

  it('07. responde al clic, cambia el estado y ejecuta el callback mock', () => {
    const onAgregar = jasmine.createSpy('onAgregar');
    renderizar(<TarjetaProducto producto={productos[1]} onAgregar={onAgregar} />);
    click(host.querySelector('button'));
    expect(onAgregar).toHaveBeenCalledOnceWith(productos[1].id);
    expect(host.querySelector('button').textContent).toBe('Agregado');
  });

  it('08. muestra contenido diferente según el carrito esté vacío o no', () => {
    const renderCarrito = carrito => <MemoryRouter><Carrito
      carrito={carrito} productos={productos} onActualizar={() => {}} onVaciar={() => {}}
    /></MemoryRouter>;
    renderizar(renderCarrito({}));
    expect(host.textContent).toContain('Tu carrito está vacío');
    expect(host.querySelector('#vaciarCarrito')).toBeNull();
    renderizar(renderCarrito({ 1: 1 }));
    expect(host.textContent).not.toContain('Tu carrito está vacío');
    expect(host.querySelector('#vaciarCarrito')).not.toBeNull();
  });

  it('09. actualiza el estado de un campo del formulario al escribir', () => {
    renderizar(<Contacto />);
    const campo = host.querySelector('#mensaje');
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    act(() => {
      setter.call(campo, 'Hola React');
      campo.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(campo.value).toBe('Hola React');
    expect(host.querySelector('#contadorMensaje').textContent).toBe('10');
  });

  it('10. muestra errores solamente después de intentar enviar datos inválidos', () => {
    renderizar(<Contacto />);
    expect(host.querySelector('#errorNombre').textContent).toBe('');
    expect(host.querySelector('#errorEmail').textContent).toBe('');
    act(() => host.querySelector('form').dispatchEvent(new Event('submit', {
      bubbles: true, cancelable: true
    })));
    expect(host.querySelector('#errorNombre').textContent).toContain('obligatorio');
    expect(host.querySelector('#errorEmail').textContent).toContain('obligatorio');
  });
});
