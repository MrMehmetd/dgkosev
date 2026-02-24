# Modern ve hafif bir Nginx imajı kullanıyoruz
FROM nginx:alpine

# Klasördeki tüm dosyaları (HTML, CSS, JS, Müzik, Görsel) Nginx'in yayın yapacağı klasöre kopyalıyoruz
COPY . /usr/share/nginx/html

# Dışarıya 80 portunu açıyoruz (web trafiği için standart port)
EXPOSE 80

# Nginx'i arka planda değil ön planda çalışacak şekilde başlatıyoruz
CMD ["nginx", "-g", "daemon off;"]
