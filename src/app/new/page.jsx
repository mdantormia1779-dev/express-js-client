"use client";
import { FloppyDisk } from "@gravity-ui/icons";
import {
    Button,
    Description,
    FieldError,
    FieldGroup,
    Fieldset,
    Form,
    Input,
    Label,
    TextArea,
    TextField,
} from "@heroui/react";

const NewPage = () => {
    const onSubmit = async (e) => {
        e.preventDefault();

        console.log("🔥 FORM SUBMITTED");

        const formData = new FormData(e.target);
        const newUser = Object.fromEntries(formData.entries());
        console.log(newUser);

        const res = await fetch("http://localhost:5000/user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        });

        const createduser = await res.json();
        console.log("✅ RESPONSE:", createduser);
    };

    return (
        <div>
            <Form className="w-full max-w-96" onSubmitCapture={onSubmit}>
                <Fieldset>
                    <Fieldset.Legend>Profile Settings</Fieldset.Legend>
                    <Description>Update your profile information.</Description>

                    <FieldGroup>
                        <TextField isRequired name="name">
                            <Label>Name</Label>
                            <Input placeholder="John Doe" />
                            <FieldError />
                        </TextField>

                        <TextField isRequired name="email" type="email">
                            <Label>Email</Label>
                            <Input placeholder="john@example.com" />
                            <FieldError />
                        </TextField>

                        <TextField isRequired name="bio">
                            <Label>Bio</Label>
                            <TextArea placeholder="Tell us about yourself..." />
                            <FieldError />
                        </TextField>
                    </FieldGroup>

                    <Fieldset.Actions>
                        <Button type="submit">
                            <FloppyDisk />
                            Save changes
                        </Button>

                        <Button type="reset" variant="secondary">
                            Cancel
                        </Button>
                    </Fieldset.Actions>
                </Fieldset>
            </Form>
        </div>
    );
};

export default NewPage;