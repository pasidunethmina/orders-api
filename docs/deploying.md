# Changing and deploying

You deploy by pushing to the `main` branch. There are no deploy commands.

## Make a change

1. Run `git pull`, because the pipeline adds its own commits.
2. Change the code in `server.js`, and add a test in `server.test.js`.
3. Run `npm test`.
4. Commit and push.

## What happens next

1. **GitHub Actions** runs the tests, builds the image and writes its version into `k8s/deployment.yaml`. If a test fails, it stops there and the running service stays as it was.
2. **Argo CD** notices the new version and starts it. The old version keeps running until the new one is ready.

## Check that it worked

On this service's page in the portal:

- **GitHub Actions** shows whether the pipeline passed.
- **Kubernetes** shows whether the new version is running.

## Undo a change

Find the commit you want to undo with `git log`, then run this with its ID:

```sh
git pull
git revert <commit ID>
git push
```

This makes a new commit that reverses the old one, and it is deployed like any other change.
