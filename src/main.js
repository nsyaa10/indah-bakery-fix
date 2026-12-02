import './app.css';
import 'iconify-icon';
import App from './App.svelte';
import { mount } from 'svelte';

const app = mount(App, {
  target: document.getElementById('app')
});

export default app;

