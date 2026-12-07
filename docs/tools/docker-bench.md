# Docker Bench for Security

Docker Bench checks the Docker daemon and host configuration. It is in the DSO catalog so `dso tools` can show it and install it. `dso audit` does not execute it.

The container step only runs Hadolint and Trivy config, and only when the repository contains a Dockerfile or compose file. Docker Bench inspects the machine that runs Docker, not the repository, so it stays out of the file scan.

## Install

The catalog install command runs the upstream image:

```bash
docker run --rm --net host --pid host --userns host --cap-add audit_control \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  docker/docker-bench-security
```

That container needs access to the Docker socket and to host paths. Run it yourself when you want a host report. DSO will not start it from `dso audit`.

## See also

- [Hadolint](/tools/hadolint)
- [Trivy](/tools/trivy)
- [Tool catalog](/tools/)
