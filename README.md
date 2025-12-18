# Mini Event Platform (MERN Stack)

A full-stack web application for creating and RSVPing to events. Built as a technical assignment for the Full Stack Intern role.

**Live Demo:** [Insert your Vercel Link Here]
**Backend API:** [Insert your Render Link Here]

## 🚀 Features
* **User Authentication:** Secure JWT-based Signup & Login.
* **Event Management:** Create events with images, dates, and capacity.
* **RSVP System:** Real-time capacity checks preventing overbooking.
* **Responsive UI:** Optimized for Mobile, Tablet, and Desktop.

## 🛠️ Tech Stack
* **Frontend:** React (Vite), Tailwind CSS, Axios.
* **Backend:** Node.js, Express.js.
* **Database:** MongoDB Atlas.
* **Deployment:** Vercel (Client) & Render (Server).

## ⚙️ How to Run Locally

1.  **Clone the Repository**
    ```bash
    git clone [https://github.com/your-username/mini-event-platform.git](https://github.com/your-username/mini-event-platform.git)
    cd mini-event-platform
    ```

2.  **Setup Backend**
    ```bash
    cd server
    npm install
    # Create a .env file with MONGO_URI and JWT_SECRET
    npm run dev
    ```

3.  **Setup Frontend**
    ```bash
    cd ../client
    npm install
    npm run dev
    ```

## 🧠 Technical Explanation: Handling Concurrency
The core challenge was ensuring the **Capacity** limit is strictly enforced, even if multiple users try to RSVP simultaneously (Race Condition).

**My Solution:**
Instead of a "Read-then-Write" approach (which is vulnerable to race conditions), I used a **MongoDB Atomic Query**.

```javascript
const updatedEvent = await Event.findOneAndUpdate(
  { 
    _id: eventId, 
    $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] } 
  },
  { 
    $push: { attendees: userId } 
  },
  { new: true }
);