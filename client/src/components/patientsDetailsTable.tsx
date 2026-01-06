import { Alert, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { useEffect, useState } from "react";
import { fetchPatients, type Patient } from "../api/patients";

export function PatientsDetailsTable() {

  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadPatients = async () => {
      try {
        const response = await fetchPatients();
        if (!isMounted) return;
        setPatients(response.data);
      } catch (err) {
        console.error("Failed to fetch patients:", err);
        if (!isMounted) return;
        setErrorMessage("Failed to load patients.");
      } finally {
        if (!isMounted) return;
        setIsLoading(false);
      }
    };

    loadPatients();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="overflow-x-auto">
      {errorMessage ? <Alert color="failure">{errorMessage}</Alert> : null}
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>First Name</TableHeadCell>
            <TableHeadCell>Last Name</TableHeadCell>
            <TableHeadCell>Age</TableHeadCell>
            <TableHeadCell>Gender</TableHeadCell>
            <TableHeadCell>Contact</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          {isLoading ? (
            <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
              <TableCell colSpan={5} className="text-gray-900 dark:text-white">
                Loading...
              </TableCell>
            </TableRow>
          ) : patients.length === 0 ? (
            <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
              <TableCell colSpan={5} className="text-gray-900 dark:text-white">
                No patients found.
              </TableCell>
            </TableRow>
          ) : (
            patients.map((patient) => (
              <TableRow key={patient._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                  {patient.firstName}
                </TableCell>
                <TableCell className="text-gray-900 dark:text-white">{patient.lastName}</TableCell>
                <TableCell className="text-gray-900 dark:text-white">{patient.age}</TableCell>
                <TableCell className="text-gray-900 dark:text-white">{patient.gender}</TableCell>
                <TableCell className="text-gray-900 dark:text-white">{patient.contactNumber}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
