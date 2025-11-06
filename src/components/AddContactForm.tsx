'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import swal from 'sweetalert';
import { addContact } from '@/lib/dbActions';
import LoadingSpinner from '@/components/LoadingSpinner';
import { AddContactSchema } from '@/lib/validationSchemas';

type FormValues = {
  id: number;
  firstName: string;
  lastName: string;
  address: string;
  image: string;
  description: string;
  owner: string;
};

const AddContactForm: React.FC = () => {
  const { data: session, status } = useSession();
  const currentUser = session?.user?.email || '';

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(AddContactSchema),
    defaultValues: {
      id: 0,
      firstName: '',
      lastName: '',
      address: '',
      image: '',
      description: '',
      owner: '',
    },
  });

  useEffect(() => {
    if (currentUser) setValue('owner', currentUser, { shouldValidate: true });
  }, [currentUser, setValue]);

  if (status === 'loading') return <LoadingSpinner />;
  if (status === 'unauthenticated') return <LoadingSpinner />;

  const onSubmit = async (data: FormValues) => {
    await addContact(data);
    await swal('Success', 'Your contact has been added', 'success', { timer: 2000 });
    reset({
      id: 0,
      firstName: '',
      lastName: '',
      address: '',
      image: '',
      description: '',
      owner: currentUser,
    });
  };

  return (
    <Container className="py-3">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8}>
          <Col className="text-center mb-3">
            <h2>Add Contact</h2>
          </Col>

          <Card className="shadow-sm" style={{ borderRadius: 12 }}>
            <Card.Body>
              <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                <input type="hidden" {...register('id', { valueAsNumber: true })} />
                <input type="hidden" {...register('owner')} />

                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>First Name</Form.Label>
                      <input
                        type="text"
                        {...register('firstName')}
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">{errors.firstName?.message as string}</div>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Last Name</Form.Label>
                      <input
                        type="text"
                        {...register('lastName')}
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">{errors.lastName?.message as string}</div>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3 mt-2">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Address</Form.Label>
                      <input
                        type="text"
                        {...register('address')}
                        className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">{errors.address?.message as string}</div>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label>Image</Form.Label>
                      <input
                        type="text"
                        {...register('image')}
                        className={`form-control ${errors.image ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">{errors.image?.message as string}</div>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3 mt-2">
                  <Col xs={12}>
                    <Form.Group>
                      <Form.Label>Description</Form.Label>
                      <input
                        type="text"
                        {...register('description')}
                        className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">{errors.description?.message as string}</div>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="pt-4">
                  <Col className="d-flex gap-3 justify-content-center">
                    <Button type="submit" variant="primary" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting…' : 'Submit'}
                    </Button>
                    <Button
                      type="button"
                      onClick={() => reset({
                        id: 0,
                        firstName: '',
                        lastName: '',
                        address: '',
                        image: '',
                        description: '',
                        owner: currentUser,
                      })}
                      variant="warning"
                      disabled={isSubmitting}
                    >
                      Reset
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddContactForm;
