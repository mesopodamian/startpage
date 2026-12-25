# Very small and secure NGINX base
FROM nginx:alpine

# Remove the default Nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy only the site's own files, so .git and the server source aren't served
COPY index.html favicon.ico *.css *.js /usr/share/nginx/html/

# Expose port 80 (inside the container)
EXPOSE 80

# NGINX runs automatically via entrypoint
