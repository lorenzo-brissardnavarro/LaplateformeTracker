# Projet La Plateforme_ Tracker

## Présentation du projet

### Contexte

Ce projet consiste à créer un système de gestion d'étudiants sous la forme d'une application Spring Boot. L'application repose sur une API REST et permet de gérer les informations des étudiants (nom, prénom, âge, adresse mail) ainsi que leurs notes. 

## Stack technique

| Catégorie | Technologie |
|---|---|
| Langage | Java 27 |
| Gestion de projet | Trello |
| Framework | Spring Boot 3 |
| SGBD | PostgreSQL |
| Persistance des données | Spring Data JPA (Hibernate) |
| Interface de communication | API REST (JSON) |
| Sécurité | Spring Security |
| Validation des données | Bean Validation |
| Tests de l'API | Thunder Client et Postman |
| Versioning | Git et GitHub |

## Base de données

La base de données est conçue à partir de trois modèles permettant de représenter sa structure et ses relations.

- **MCD (Modèle Conceptuel de Données)**
- **MLD (Modèle Logique de Données)** 
- **MPD (Modèle Physique de Données)**

### MCD

![Modèle Conceptuel de Données](./docs/MCD.png)

### MLD

![Modèle Logique de Données](./docs/MLD.png)

### MPD

![Modèle Physique de Données](./docs/MPD.png)


## Installation du projet

### 1. Création du projet Spring Boot

Le projet peut être créé à l'aide de [Spring Initializr](https://start.spring.io/).

Sélectionnez les dépendances nécessaires au projet, notamment Spring Web, Spring Data JPA, Spring Security, Validation et PostgreSQL Driver.

### 2. Configuration de PostgreSQL

Ajoutez la dépendance PostgreSQL Driver dans le fichier `pom.xml` si elle n'a pas été sélectionnée lors de la création du projet avec Spring Initializr :

```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
```

### 3. Installation de pgAdmin 4

Pour administrer votre base de données PostgreSQL, vous pouvez installer [pgAdmin 4](https://www.pgadmin.org/download/).

#### Création de la base de données

Pour créer votre base de données :

1. Ouvrez pgAdmin 4.
2. Dépliez l'onglet **Servers**.
3. Faites un clic droit sur **Databases**, puis sélectionnez **Create**.
4. Indiquez le nom souhaité pour votre base de données.
5. Sélectionnez **Save**.

Votre base de données est maintenant créée !

### 5. Configuration des variables d'environnement

Afin de ne pas inscrire directement les identifiants de connexion à la base de données dans le projet, il est préférable d'utiliser des variables d'environnement.

À la racine du projet, créez un fichier `.env` contenant les variables suivantes :

```env
DB_URL=jdbc:postgresql://localhost:5432/nom-de-votre-bdd
DB_USERNAME=username
DB_PASSWORD=votre-mot-de-passe
```

Remplacez les valeurs par vos propres informations de connexion à PostgreSQL.

Pour permettre à Spring Boot de récupérer ces variables depuis le fichier `.env`, ajoutez la dépendance suivante dans le fichier `pom.xml` :

```xml
<dependency>
    <groupId>me.paulschwarz</groupId>
    <artifactId>springboot4-dotenv</artifactId>
    <version>5.1.0</version>
</dependency>
```

Dans votre fichier `application.yaml`, configurez ensuite la connexion à la base de données :

```yaml
spring:
  datasource:
    url: ${DB_URL}
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}
```

**Important :** pensez à ajouter le fichier `.env` dans votre `.gitignore` afin de ne pas publier vos identifiants de connexion sur GitHub.

### 6. Lancement du projet

Une fois les différentes étapes de configuration terminées, vous pouvez lancer le projet depuis votre IDE ou à l'aide de Maven :

```bash
./mvnw spring-boot:run
```

## Ressources complémentaires

Pour vous accompagner dans la configuration de l'environnement et de PostgreSQL, je vous recommande vivement ce tutoriel vidéo :

[Découvrir le tutoriel sur YouTube](https://www.youtube.com/watch?v=pR5-lO5hgUA)


### Collection Postman

Pour tester les différents endpoints de l'API, vous pouvez récupérer la collection Postman ci-dessous :

[Télécharger la collection Postman](postman/LaPlateforme_Tracker.postman_collection.json)

Pour l'utiliser, ouvrez Postman, cliquez sur **Import**, puis sélectionnez le fichier JSON téléchargé.
