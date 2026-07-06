TYPE=VIEW
query=select `a`.`Appointment_ID` AS `Appointment_ID`,`pu`.`U_Name` AS `Patient_Name`,`tu`.`U_Name` AS `Therapist_Name`,`a`.`Appointment_Date` AS `Appointment_Date`,`a`.`Appointment_Time` AS `Appointment_Time`,`a`.`Status` AS `Status` from ((((`mentalhealthdb`.`appointments` `a` join `mentalhealthdb`.`patient` `p` on(`a`.`Patient_ID` = `p`.`Patient_ID`)) join `mentalhealthdb`.`users` `pu` on(`p`.`Patient_ID` = `pu`.`User_ID`)) join `mentalhealthdb`.`therapist` `t` on(`a`.`Therapist_ID` = `t`.`Therapist_ID`)) join `mentalhealthdb`.`users` `tu` on(`t`.`Therapist_ID` = `tu`.`User_ID`))
md5=1128e2ce55a68195e5a113778fba1fa8
updatable=1
algorithm=0
definer_user=root
definer_host=localhost
suid=2
with_check_option=0
timestamp=0001780735835012000
create-version=2
source=SELECT\n    A.Appointment_ID,\n\n    PU.U_Name AS Patient_Name,\n    TU.U_Name AS Therapist_Name,\n\n    A.Appointment_Date,\n    A.Appointment_Time,\n    A.Status\n\nFROM APPOINTMENTS A\n\nJOIN PATIENT P\nON A.Patient_ID = P.Patient_ID\n\nJOIN USERS PU\nON P.Patient_ID = PU.User_ID\n\nJOIN THERAPIST T\nON A.Therapist_ID = T.Therapist_ID\n\nJOIN USERS TU\nON T.Therapist_ID = TU.User_ID
client_cs_name=cp850
connection_cl_name=cp850_general_ci
view_body_utf8=select `a`.`Appointment_ID` AS `Appointment_ID`,`pu`.`U_Name` AS `Patient_Name`,`tu`.`U_Name` AS `Therapist_Name`,`a`.`Appointment_Date` AS `Appointment_Date`,`a`.`Appointment_Time` AS `Appointment_Time`,`a`.`Status` AS `Status` from ((((`mentalhealthdb`.`appointments` `a` join `mentalhealthdb`.`patient` `p` on(`a`.`Patient_ID` = `p`.`Patient_ID`)) join `mentalhealthdb`.`users` `pu` on(`p`.`Patient_ID` = `pu`.`User_ID`)) join `mentalhealthdb`.`therapist` `t` on(`a`.`Therapist_ID` = `t`.`Therapist_ID`)) join `mentalhealthdb`.`users` `tu` on(`t`.`Therapist_ID` = `tu`.`User_ID`))
mariadb-version=100432
