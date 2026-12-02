## Endpoints

### Register User

* **Method:** `POST`
* **Path:** `/api/users/register`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `username` | string | Yes |
| `email` | string | Yes |
| `password` | string | Yes |

### Login User

* **Method:** `POST`
* **Path:** `/api/users/login`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `email` | string | Yes |
| `password` | string | Yes |

### Get Projects

* **Method:** `GET`
* **Path:** `/api/projects`

No request parameters.

### Create Project

* **Method:** `POST`
* **Path:** `/api/projects`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `name` | string | Yes |
| `description` | string | No |

### Get Project

* **Method:** `GET`
* **Path:** `/api/projects/:id`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `id` | string | Yes |

### Update Project

* **Method:** `PUT`
* **Path:** `/api/projects/:id`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `id` | string | Yes |
| `name` | string | No |
| `description` | string | No |

### Delete Project

* **Method:** `DELETE`
* **Path:** `/api/projects/:id`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `id` | string | Yes |

### Get Tasks

* **Method:** `GET`
* **Path:** `/api/projects/:id/tasks`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `id` | string | Yes |

### Create Task

* **Method:** `POST`
* **Path:** `/api/projects/:id/tasks`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `id` | string | Yes |
| `title` | string | Yes |
| `description` | string | No |
| `status` | string | No |

### Update Task

* **Method:** `PUT`
* **Path:** `/api/tasks/:id`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `id` | string | Yes |
| `title` | string | No |
| `description` | string | No |
| `status` | string | No |

### Delete Task

* **Method:** `DELETE`
* **Path:** `/api/tasks/:id`

| Parameter | Type | Required |
| :--- | :--- | :--- |
| `id` | string | Yes |