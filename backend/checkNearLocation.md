GET {{baseURL}}/lab/near_labs?longitude=72.8777&latitude=19.0760&maxDistance=10000
```
**Expected:** Apollo Diagnostics Andheri, HealthCare Diagnostics Bandra

---

### **Test 2: Delhi (10km range - 1 lab milega)**
```
GET {{baseURL}}/lab/near_labs?longitude=77.2090&latitude=28.6139&maxDistance=10000
```
**Expected:** SRL Diagnostics Delhi

---

### **Test 3: Bangalore (10km range - 1 lab milega)**
```
GET {{baseURL}}/lab/near_labs?longitude=77.5946&latitude=12.9716&maxDistance=10000
```
**Expected:** Dr. Lal PathLabs Bangalore

---

### **Test 4: Chennai (10km range - 1 lab milega)**
```
GET {{baseURL}}/lab/near_labs?longitude=80.2707&latitude=13.0827&maxDistance=10000
```
**Expected:** Thyrocare Chennai

---

### **Test 5: Thane (10km range - 1 lab milega)**
```
GET {{baseURL}}/lab/near_labs?longitude=72.9781&latitude=19.2183&maxDistance=10000
```
**Expected:** Metro Path Labs Thane

---

### **Test 6: Random location with no labs nearby**
```
GET {{baseURL}}/lab/near_labs?longitude=75.8577&latitude=22.7196&maxDistance=10000
```
**Expected:** Empty array (0 labs)

---

### **Test 7: Increase range to 50km (more labs milenge)**
```
GET {{baseURL}}/lab/near_labs?longitude=72.8777&latitude=19.0760&maxDistance=50000
```
**Expected:** 4 labs (Andheri, Bandra, Thane, Navi Mumbai, Pune nearby)

---

### **Test 8: Very small range 1km**
```
GET {{baseURL}}/lab/near_labs?longitude=72.8777&latitude=19.0760&maxDistance=1000
```
**Expected:** 0 labs (too small range)

---

### **Test 9: Pune (10km range)**
```
GET {{baseURL}}/lab/near_labs?longitude=73.8567&latitude=18.5204&maxDistance=10000
```
**Expected:** Max Healthcare Pune

---

### **Test 10: Invalid coordinates (validation test)**
```
GET {{baseURL}}/lab/near_labs?longitude=abc&latitude=xyz&maxDistance=10000