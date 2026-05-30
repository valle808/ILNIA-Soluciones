# Code Test - ILNIA Soluciones

This is my solution for the code test. It's split into two parts: a Symfony backend and a React frontend.

---

## How to run the backend

You'll need PHP 8.1+, Composer, and a Symfony project already set up.

Drop `SumController.php` into your `src/Controller/` folder and that's basically it. The route is already defined with the attribute, so Symfony should pick it up automatically.

Start the server with:

```bash
symfony server:start
```

You can test it with curl or Postman:

```bash
curl -X POST http://localhost:8000/api/sum \
 -H "Content-Type: application/json" \
   -d '{"a": 3, "b": 7}'
```

Should return `{"sum": 10}`. If `a` or `b` are not numbers it returns a 400 with an error message.

---

## How to run the frontend

Just drop `Calculator.jsx` into your components folder and import it:

```jsx
import Calculator from './components/Calculator';
```

Then render it wherever you want:

```jsx
<Calculator />
```

One thing to keep in mind: the component calls `/api/sum`, so if you're running the frontend and backend on different ports you'll need to set up a proxy in your Vite or webpack config. Something like:

```js
// vite.config.js
proxy: {
  '/api': 'http://localhost:8000'
}
```

That's it.
Sergio Valle