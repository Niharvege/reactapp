# Deployment Guide

This document provides step-by-step instructions for deploying the React Booking Application to various hosting platforms.

## Table of Contents

- [AWS Amplify](#aws-amplify)
- [Vercel](#vercel)
- [Netlify](#netlify)
- [Docker](#docker)
- [GitHub Pages](#github-pages)

---

## AWS Amplify

### Prerequisites
- AWS Account
- GitHub/GitLab/Bitbucket repository

### Steps

1. **Push code to repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to AWS Amplify**
   - Log in to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" → "Host web app"
   - Connect your repository
   - The `amplify.yml` file will be detected automatically
   - Review settings and click "Save and deploy"

3. **Build Settings** (auto-configured via amplify.yml)
   - Build command: `npm run build`
   - Output directory: `dist`
   - Node version: 18

### Custom Domain (Optional)
- Go to "Domain management"
- Click "Add domain"
- Follow the instructions to configure DNS

---

## Vercel

### Option 1: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: Deploy via Web Interface

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Import your Git repository
4. Vercel will auto-detect settings
5. Click "Deploy"

### Build Settings
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

---

## Netlify

### Option 1: Deploy via CLI

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy to production
netlify deploy --prod
```

### Option 2: Deploy via Web Interface

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to Git provider
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy"

### Build Settings
The `netlify.toml` file configures everything automatically:
- Node version: 18
- SPA redirects configured
- Security headers enabled

---

## Docker

### Build and Run Locally

```bash
# Build the Docker image
docker build -t react-booking-app .

# Run the container
docker run -p 80:80 react-booking-app

# Access the app
# Open http://localhost in your browser
```

### Deploy to Docker Hub

```bash
# Tag the image
docker tag react-booking-app yourusername/react-booking-app:latest

# Push to Docker Hub
docker push yourusername/react-booking-app:latest
```

### Deploy to Cloud Platforms

#### AWS ECS
1. Push image to Amazon ECR
2. Create ECS task definition
3. Create ECS service
4. Configure load balancer

#### Google Cloud Run
```bash
# Build and deploy
gcloud run deploy react-booking-app \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

#### Azure Container Instances
```bash
# Create container
az container create \
  --resource-group myResourceGroup \
  --name react-booking-app \
  --image yourusername/react-booking-app:latest \
  --dns-name-label react-booking-app \
  --ports 80
```

---

## GitHub Pages

GitHub Pages requires additional configuration for SPAs.

### Steps

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/react-booking-app",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     base: '/react-booking-app/',
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub**
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages / root
   - Save

---

## Environment Variables

For different environments, create `.env` files:

### .env.production
```env
VITE_APP_NAME=Booking Appointment App
VITE_APP_VERSION=1.0.0
```

### Usage in Code
```javascript
const appName = import.meta.env.VITE_APP_NAME;
```

---

## Post-Deployment Checklist

- [ ] Test all booking functionality
- [ ] Verify localStorage persistence
- [ ] Check responsive design on mobile
- [ ] Test form validation
- [ ] Verify no console errors
- [ ] Test double-booking prevention
- [ ] Check all buttons and interactions
- [ ] Verify delete functionality
- [ ] Test on multiple browsers
- [ ] Configure custom domain (if applicable)
- [ ] Set up SSL certificate
- [ ] Configure CDN (optional)
- [ ] Set up analytics (optional)

---

## Troubleshooting

### Build Fails
- Ensure Node.js version >= 18.0.0
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for dependency conflicts

### Routing Issues (404 on refresh)
- Verify `_redirects` file is in public/
- Check platform-specific SPA configuration
- For Netlify: ensure `netlify.toml` is present
- For Vercel: ensure `vercel.json` is present

### localStorage Not Working
- Check browser privacy settings
- Ensure HTTPS is enabled
- Verify no Content Security Policy blocking

---

## Performance Optimization

### After Deployment

1. **Enable Gzip/Brotli Compression** (usually automatic on modern platforms)
2. **Configure CDN** (Cloudflare, AWS CloudFront)
3. **Monitor Performance**
   - Use Lighthouse
   - Check Core Web Vitals
   - Monitor bundle size

### Current Bundle Sizes
- Main JS (vendor): ~140 KB (45 KB gzipped)
- App JS: ~10 KB (3.4 KB gzipped)
- CSS: ~6.6 KB (1.8 KB gzipped)

---

## Support

For deployment issues:
1. Check the platform-specific documentation
2. Review build logs
3. Verify all configuration files are committed
4. Ensure dependencies are installed

Happy Deploying! 🚀
