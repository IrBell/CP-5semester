create table if not exists astronomical_objects (
                                                    id serial primary key ,
                                                    name Varchar(255)not null,
    type varchar(100) not null,
    description varchar(500) not null,
    image_url varchar(100) not null
    );

