# orders-api

Keeps track of customer orders

## What it offers

| Address | Returns |
|---|---|
| `/` | The service name and where it is running |
| `/healthz` | `ok` when the service is ready |

Any other address returns a 404 error. When you add an address, add it to this table too.

## Open the running service

The service runs inside the Kubernetes cluster, so open a tunnel to it first:

```sh
kubectl port-forward service/orders-api 8080:80
```

Then go to <http://localhost:8080>. Press Ctrl+C to close the tunnel.

## Run it on your computer

You need Node.js 26.

```sh
npm start
```

Then go to <http://localhost:8080>. Press Ctrl+C to stop it.
