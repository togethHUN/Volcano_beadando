# Quick installation

## Get app

```bash
git clone https://github.com/oktatapi/vulcano_sipere.git vulcano
cd vulcano
npm install
```

## Generate conf and key

```bash
node op conf:generate
node op key:generate
```

## Migration and seeding

```bash
node op migrate
node op db:seed
```
