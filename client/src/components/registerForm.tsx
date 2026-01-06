import { Alert, Button, Label, Radio, TextInput } from "flowbite-react";
import { useState, type FormEvent } from "react";
import { registerPatient, type PatientPayload } from "../api/patients.ts";

export function RegisterForm() {

    const [formData, setFormData] = useState<PatientPayload>({
        firstName: "",
        lastName: "",
        age: 0,
        gender: "Male",
        address: "",
        contactNumber: "",
        medicalHistory: "",
    });

    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setSuccessMessage(null);
        setErrorMessage(null);

        try {
            await registerPatient(formData);
            console.log("Form Data Submitted: ", formData);
            setSuccessMessage("Patient registered successfully!");
        } catch (err) {
            console.error("Failed to register patient:", err);
            const messageFromServer = (err as any)?.response?.data?.message;
            setErrorMessage(messageFromServer || "Failed to register patient. Please try again.");
        }
    }

    return (
        <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}>
            {successMessage ? <Alert color="success">{successMessage}</Alert> : null}
            {errorMessage ? <Alert color="failure">{errorMessage}</Alert> : null}
            <div>
                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="fname">First Name</Label>
                    </div>
                    <TextInput id="fname" type="text" required shadow onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="lname">Last Name</Label>
                    </div>
                    <TextInput id="lname" type="text" required shadow onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="age">Age</Label>
                    </div>
                    <TextInput id="age" type="number" required shadow onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })} />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="gender-male">Gender</Label>
                    </div>

                    <div className="flex max-w-md flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Radio id="gender-male" name="gender" value="Male" defaultChecked onChange={() => setFormData({ ...formData, gender: "Male" })} />
                            <Label htmlFor="gender-male">Male</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio id="gender-female" name="gender" value="Female" onChange={() => setFormData({ ...formData, gender: "Female" })} />
                            <Label htmlFor="gender-female">Female</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio id="gender-other" name="gender" value="Other" onChange={() => setFormData({ ...formData, gender: "Other" })} />
                            <Label htmlFor="gender-other">Other</Label>
                        </div>

                    </div>
                </div>

                <div className="mb-2 block">
                    <Label htmlFor="address">Address</Label>
                </div>
                <TextInput id="address" type="text" placeholder="123 Main St" required shadow onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
            </div>
            <div>
                <div className="mb-2 block">
                    <Label htmlFor="contact">Contact Number</Label>
                </div>
                <TextInput id="contact" type="text" required shadow onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })} />
            </div>
            <Button type="submit">Register new account</Button>
        </form>
    );
}
