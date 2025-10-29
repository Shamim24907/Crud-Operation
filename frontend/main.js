const API_URL = 'http://localhost:3000/api/user';

function showSection(section) {
    const createSection = document.getElementById('createSection');
    const updateSection = document.getElementById('updateSection');
    
    if (section === 'create') {
        createSection.style.display = 'block';
        updateSection.style.display = 'none';
    } else if (section === 'update') {
        createSection.style.display = 'none';
        updateSection.style.display = 'block';
    } else {
        createSection.style.display = 'block';
        updateSection.style.display = 'none';
    }
}

function showAlert(id, message, type) {
    const alert = document.getElementById(id);
    alert.textContent = message;
    alert.className = `alert alert-${type}`;
    alert.style.display = 'block';
    
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

// Create User
document.getElementById('createForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('createEmail').value;
    const name = document.getElementById('createName').value;
    
    try {
        const response = await fetch(`${API_URL}/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, name: name || null })
        });

        const data = await response.json();

        if (response.ok) {
            showAlert('createAlert', data.message || 'User created successfully!', 'success');
            document.getElementById('createForm').reset();
            loadUsers();
        } else {
            showAlert('createAlert', data.error || 'Failed to create user', 'error');
        }
    } catch (error) {
        showAlert('createAlert', 'Error: ' + error.message, 'error');
    }
});

// Load Users
async function loadUsers() {
    const container = document.getElementById('usersContainer');
    container.innerHTML = '<div class="loading">Loading users...</div>';

    try {
        const response = await fetch(`${API_URL}/getall`);
        const users = await response.json();

        document.getElementById('totalUsers').textContent = users.length;

        if (response.ok && users.length > 0) {
            let html = `
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Email</th>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            users.forEach(user => {
                html += `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.email}</td>
                        <td>${user.name || 'Not set'}</td>
                        <td><span class="badge">Active</span></td>
                        <td>
                            <div class="action-btns">
                                <button class="btn-icon btn-edit" onclick="editUser('${user.email}', '${user.name || ''}')">Edit</button>
                                <button class="btn-icon btn-delete" onclick="deleteUser('${user.email}')">Delete</button>
                            </div>
                        </td>
                    </tr>
                `;
            });

            html += '</tbody></table>';
            container.innerHTML = html;
        } else if (users.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📭</div>
                    <div style="font-size: 18px; margin-bottom: 8px;">No users found</div>
                    <div>Create your first user to get started</div>
                </div>
            `;
        }
    } catch (error) {
        container.innerHTML = `<div class="empty-state">Error: ${error.message}</div>`;
    }
}

// Edit User
function editUser(email, name) {
    document.getElementById('updateEmail').value = email;
    document.getElementById('updateName').value = name;
    showSection('update');
    document.getElementById('updateSection').scrollIntoView({ behavior: 'smooth' });
}

// Update User
document.getElementById('updateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('updateEmail').value;
    const newName = document.getElementById('updateName').value;
    
    try {
        const response = await fetch(`${API_URL}/${email}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: newName })
        });

        const data = await response.json();

        if (response.ok) {
            showAlert('updateAlert', data.message || 'User updated successfully!', 'success');
            document.getElementById('updateForm').reset();
            loadUsers();
        } else {
            showAlert('updateAlert', data.error || 'Failed to update user', 'error');
        }
    } catch (error) {
        showAlert('updateAlert', 'Error: ' + error.message, 'error');
    }
});

// Delete User
async function deleteUser(email) {
    if (!confirm(`Are you sure you want to delete user: ${email}?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${encodeURIComponent(email)}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            loadUsers();
            alert(data.message || 'User deleted successfully!');
        } else {
            alert(data.error || 'Failed to delete user');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

// Load users on page load
window.addEventListener('DOMContentLoaded', loadUsers);